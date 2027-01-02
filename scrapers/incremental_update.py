"""Incremental 24-hour update check for Shshkti scraped datasets.

Runs the scraping + merge/preprocess pipeline into an isolated temporary staging
area with retries, per-source regression guards, dataset validation, and a
circuit breaker. Compares each record by `id` against the currently published
web dataset and only updates files atomically when changes pass validation.
"""

from __future__ import annotations

import hashlib
import json
import os
import tempfile
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from scrapers import (
    merge_and_enrich,
    preprocess,
    scrape_buddy4study,
    scrape_nsp,
    scrape_state_and_central,
    scrape_vikaspedia,
)

WEB_FIELDS = (
    "id",
    "title",
    "short_title",
    "type",
    "target_gender",
    "category",
    "level",
    "state",
    "ministry_or_provider",
    "summary",
    "benefits",
    "eligibility",
    "documents_required",
    "application_process",
    "application_mode",
    "status",
    "is_discontinued",
    "deadline",
    "official_url",
    "sources",
    "source_urls",
)

MIN_RECORDS_FOR_REGRESSION_GUARD = 10
REGRESSION_MIN_RATIO = 0.60
MIN_EXISTING_FOR_CIRCUIT_BREAKER = 20
CIRCUIT_BREAKER_MIN_RATIO = 0.85
MAX_RETRIES = 2
RETRY_BASE_DELAY_SECONDS = 3.0


def _atomic_write_json(
    path: Path,
    data: Any,
    indent: int | None = None,
    compact: bool = False,
) -> None:
    """Atomically write UTF-8 JSON to a sibling .tmp file then os.replace()."""
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = path.with_name(f".{path.name}.{os.getpid()}.tmp")
    if compact:
        payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    else:
        payload = json.dumps(data, ensure_ascii=False, indent=indent)
    try:
        tmp_path.write_text(payload, encoding="utf-8")
        os.replace(tmp_path, path)
    except Exception:
        if tmp_path.exists():
            try:
                tmp_path.unlink()
            except OSError:
                pass
        raise


def _canonical_hash(record: dict[str, Any]) -> str:
    """Stable content hash of a web record for change detection."""
    payload = {field: record.get(field) for field in WEB_FIELDS}
    serialized = json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(serialized.encode("utf-8")).hexdigest()


def _to_web_record(record: dict[str, Any]) -> dict[str, Any]:
    return {field: record.get(field) for field in WEB_FIELDS}


def _count_existing_raw(path: Path) -> int:
    """Return record count in an existing raw JSON list, or 0 if missing/invalid."""
    if not path.exists():
        return 0
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return len(data) if isinstance(data, list) else 0
    except Exception:  # noqa: BLE001
        return 0


def _is_valid_record(record: Any) -> bool:
    """Return True if a record has non-empty string id and title."""
    if not isinstance(record, dict):
        return False
    rec_id = record.get("id")
    title = record.get("title")
    return bool(str(rec_id).strip() if rec_id is not None else "") and bool(
        str(title).strip() if title is not None else ""
    )


def _run_scraper_staged(
    name: str,
    fn: Any,
    live_target: Path,
    *,
    max_retries: int = MAX_RETRIES,
    base_delay_seconds: float = RETRY_BASE_DELAY_SECONDS,
    write_live: bool = True,
) -> dict[str, Any]:
    """Run one scraper in an isolated temp file with retry and regression guard."""
    prev_count = _count_existing_raw(live_target)
    started = time.monotonic()
    last_error: str | None = None
    attempts = 0
    max_attempts = max_retries + 1

    with tempfile.TemporaryDirectory(prefix=f"shshkti_{name}_") as tmp_dir:
        staged_target = Path(tmp_dir) / live_target.name

        for attempt in range(1, max_attempts + 1):
            attempts = attempt
            if staged_target.exists():
                try:
                    staged_target.unlink()
                except OSError:
                    pass

            try:
                fn(staged_target)
                if not staged_target.exists() or staged_target.stat().st_size <= 2:
                    raise ValueError("output file missing or empty")

                parsed = json.loads(staged_target.read_text(encoding="utf-8"))
                if not isinstance(parsed, list):
                    raise ValueError(f"expected JSON list, got {type(parsed).__name__}")
                if len(parsed) == 0:
                    raise ValueError("scraper returned an empty list")

                new_count = len(parsed)
                if (
                    prev_count >= MIN_RECORDS_FOR_REGRESSION_GUARD
                    and new_count < int(prev_count * REGRESSION_MIN_RATIO)
                ):
                    reason = (
                        f"regression guard triggered: {new_count} records < 60% "
                        f"of previous {prev_count} records"
                    )
                    print(f"[Incremental] {name}: {reason}; keeping previous raw file.")
                    return {
                        "status": "kept_previous",
                        "records": new_count,
                        "previous_records": prev_count,
                        "attempts": attempts,
                        "duration_ms": int((time.monotonic() - started) * 1000),
                        "error": reason,
                    }

                if write_live:
                    _atomic_write_json(live_target, parsed, indent=2)

                return {
                    "status": "ok",
                    "records": new_count,
                    "previous_records": prev_count,
                    "attempts": attempts,
                    "duration_ms": int((time.monotonic() - started) * 1000),
                    "error": None,
                }
            except Exception as exc:  # noqa: BLE001
                last_error = f"{type(exc).__name__}: {exc}"
                if attempt < max_attempts:
                    delay = base_delay_seconds * (2 ** (attempt - 1))
                    print(
                        f"[Incremental] {name}: attempt {attempt}/{max_attempts} failed "
                        f"({last_error}). Retrying in {delay:.0f}s..."
                    )
                    time.sleep(delay)
                else:
                    print(
                        f"[Incremental] {name}: failed after {attempts} attempts "
                        f"({last_error}); keeping previous raw data if available."
                    )

    return {
        "status": "failed",
        "records": 0,
        "previous_records": prev_count,
        "attempts": attempts,
        "duration_ms": int((time.monotonic() - started) * 1000),
        "error": last_error,
    }


def _print_summary(report: dict[str, Any], dry_run: bool = False) -> None:
    """Print a clean, readable summary table for the sync run."""
    mode = "DRY RUN" if dry_run else "LIVE"
    print("\n" + "=" * 78)
    print(f"Shshkti Incremental Sync Summary [{mode}] — {report['checked_at_utc']}")
    print("=" * 78)

    sources = report.get("sources_status") or {}
    if sources:
        print(
            f"{'Source':<16} {'Status':<15} {'Records':>8} {'Prev':>8} "
            f"{'Tries':>6} {'Time(ms)':>9}  Note"
        )
        print("-" * 78)
        for name, info in sources.items():
            note = (info.get("error") or "")[:40]
            print(
                f"{name:<16} {info.get('status', 'unknown'):<15} "
                f"{info.get('records', 0):>8} {info.get('previous_records', 0):>8} "
                f"{info.get('attempts', 0):>6} {info.get('duration_ms', 0):>9}  {note}"
            )
        print("-" * 78)

    print(
        f"Dataset: existing={report['total_existing']} | staged={report['total_staged']} | "
        f"+{report['added_count']} added | ~{report['updated_count']} updated | "
        f"-{report['removed_count']} removed | {report['unchanged_count']} unchanged | "
        f"malformed_dropped={report.get('malformed_dropped', 0)}"
    )
    if report.get("aborted"):
        print(f"Status : ABORTED — {report.get('aborted_reason')}")
    elif dry_run:
        print(f"Status : DRY RUN (has_changes={report['has_changes']}; no live files modified)")
    elif report.get("has_changes"):
        print("Status : UPDATED (live dataset and reports written atomically)")
    else:
        print("Status : NO CHANGES (dataset untouched; update reports refreshed)")
    print("=" * 78 + "\n")


def diff_and_apply(
    existing_web_path: Path,
    staged_full_path: Path,
    output_full_path: Path,
    output_web_path: Path,
    report_path: Path,
    *,
    web_report_path: Path | None = Path("web/public/update_report.json"),
    staged_report_path: Path | None = None,
    dataset_report_path: Path | None = Path("data/dataset_report.json"),
    sources_status: dict[str, dict[str, Any]] | None = None,
    dry_run: bool = False,
) -> dict[str, Any]:
    """Validate staged records, guard against shrinkage, and apply only changes."""
    raw_staged_full: list[Any] = json.loads(staged_full_path.read_text(encoding="utf-8"))
    if not isinstance(raw_staged_full, list):
        raise ValueError(f"Staged dataset must be a JSON list, got {type(raw_staged_full).__name__}")

    valid_full: list[dict[str, Any]] = []
    malformed_dropped = 0
    for row in raw_staged_full:
        if _is_valid_record(row):
            valid_full.append(row)
        else:
            malformed_dropped += 1

    staged_web = [_to_web_record(r) for r in valid_full]

    if existing_web_path.exists():
        existing_web: list[dict[str, Any]] = json.loads(existing_web_path.read_text(encoding="utf-8"))
    else:
        existing_web = []

    existing_by_id = {str(r["id"]).strip(): r for r in existing_web if r.get("id") is not None}
    staged_by_id = {str(r["id"]).strip(): r for r in staged_web if r.get("id") is not None}

    added_ids: list[str] = []
    updated_ids: list[str] = []
    unchanged_ids: list[str] = []
    removed_ids: list[str] = []

    merged_web: list[dict[str, Any]] = []

    for rec_id, candidate in staged_by_id.items():
        prev = existing_by_id.get(rec_id)
        if prev is None:
            added_ids.append(rec_id)
            merged_web.append(candidate)
        elif _canonical_hash(prev) != _canonical_hash(candidate):
            updated_ids.append(rec_id)
            merged_web.append(candidate)
        else:
            unchanged_ids.append(rec_id)
            merged_web.append(prev)

    for rec_id in existing_by_id:
        if rec_id not in staged_by_id:
            removed_ids.append(rec_id)

    total_existing = len(existing_web)
    total_staged = len(staged_by_id)
    has_changes = bool(added_ids or updated_ids or removed_ids)

    aborted = False
    aborted_reason: str | None = None
    min_required = int(total_existing * CIRCUIT_BREAKER_MIN_RATIO)
    if total_existing >= MIN_EXISTING_FOR_CIRCUIT_BREAKER and total_staged < min_required:
        aborted = True
        aborted_reason = (
            f"circuit breaker triggered: staged dataset has {total_staged} valid records "
            f"(< 85% minimum {min_required} of existing {total_existing})"
        )

    report: dict[str, Any] = {
        "checked_at_utc": datetime.now(timezone.utc).isoformat(),
        "has_changes": has_changes,
        "aborted": aborted,
        "aborted_reason": aborted_reason,
        "malformed_dropped": malformed_dropped,
        "total_existing": total_existing,
        "total_staged": total_staged,
        "added_count": len(added_ids),
        "updated_count": len(updated_ids),
        "unchanged_count": len(unchanged_ids),
        "removed_count": len(removed_ids),
        "added_ids": added_ids[:50],
        "updated_ids": updated_ids[:50],
        "removed_ids": removed_ids[:50],
        "sources_status": sources_status or {},
    }

    if not dry_run:
        _atomic_write_json(report_path, report, indent=2)
        if web_report_path is not None:
            _atomic_write_json(web_report_path, report, indent=2)

    if aborted:
        print(f"[Incremental] ABORTED: {aborted_reason}. Live dataset files left untouched.")
    elif dry_run:
        print(
            f"[Incremental] Dry run complete: +{len(added_ids)} added, "
            f"~{len(updated_ids)} updated, -{len(removed_ids)} removed, "
            f"{len(unchanged_ids)} unchanged, {malformed_dropped} malformed dropped."
        )
    elif has_changes:
        _atomic_write_json(output_full_path, valid_full, indent=2)
        _atomic_write_json(output_web_path, merged_web, compact=True)
        if (
            dataset_report_path is not None
            and staged_report_path is not None
            and staged_report_path.exists()
        ):
            dataset_report = json.loads(staged_report_path.read_text(encoding="utf-8"))
            _atomic_write_json(dataset_report_path, dataset_report, indent=2)
        print(
            f"[Incremental] Applied changes: +{len(added_ids)} added, "
            f"~{len(updated_ids)} updated, -{len(removed_ids)} removed, "
            f"{len(unchanged_ids)} unchanged."
        )
    else:
        print(
            f"[Incremental] No changes detected across {len(unchanged_ids)} records. "
            "Dataset files left untouched; update reports refreshed."
        )

    _print_summary(report, dry_run=dry_run)
    return report


def run(skip_scrape: bool = False, dry_run: bool = False) -> dict[str, Any]:
    raw_dir = Path("data/raw")
    raw_dir.mkdir(parents=True, exist_ok=True)

    scrapers = (
        ("vikaspedia", scrape_vikaspedia.run, raw_dir / "vikaspedia_raw.json"),
        ("nsp", scrape_nsp.run, raw_dir / "nsp_raw.json"),
        ("state_central", scrape_state_and_central.run, raw_dir / "state_central_raw.json"),
        ("buddy4study", scrape_buddy4study.run, raw_dir / "buddy4study_raw.json"),
    )

    sources_status: dict[str, dict[str, Any]] = {}
    if skip_scrape:
        for name, _, target in scrapers:
            prev_count = _count_existing_raw(target)
            sources_status[name] = {
                "status": "skipped",
                "records": prev_count,
                "previous_records": prev_count,
                "attempts": 0,
                "duration_ms": 0,
                "error": None,
            }
    else:
        for name, fn, target in scrapers:
            sources_status[name] = _run_scraper_staged(
                name,
                fn,
                target,
                write_live=not dry_run,
            )

    with tempfile.TemporaryDirectory(prefix="shshkti_stage_") as tmp_dir:
        tmp_path = Path(tmp_dir)
        staged_full = tmp_path / "shshkti_schemes_staged.json"
        staged_report = tmp_path / "dataset_report_staged.json"

        merge_and_enrich.run(
            raw_dir=raw_dir,
            output_json=staged_full,
            report_json=staged_report,
        )
        preprocess.run(
            input_path=staged_full,
            output_path=staged_full,
            report_path=staged_report,
        )

        return diff_and_apply(
            existing_web_path=Path("web/public/scrapedSchemes.json"),
            staged_full_path=staged_full,
            output_full_path=Path("data/shshkti_schemes.json"),
            output_web_path=Path("web/public/scrapedSchemes.json"),
            report_path=Path("data/update_report.json"),
            web_report_path=Path("web/public/update_report.json"),
            staged_report_path=staged_report,
            dataset_report_path=Path("data/dataset_report.json"),
            sources_status=sources_status,
            dry_run=dry_run,
        )
