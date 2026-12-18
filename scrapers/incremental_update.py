"""Incremental 24-hour update check for Shshkti scraped datasets.

Runs the scraping + merge/preprocess pipeline into a temporary staging area,
compares each record by `id` against the currently published web dataset, and
only updates records that actually changed. If nothing changed, no dataset
files are modified.
"""

from __future__ import annotations

import hashlib
import json
import tempfile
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


def _canonical_hash(record: dict[str, Any]) -> str:
    """Stable content hash of a web record for change detection."""
    payload = {field: record.get(field) for field in WEB_FIELDS}
    serialized = json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(serialized.encode("utf-8")).hexdigest()


def _to_web_record(record: dict[str, Any]) -> dict[str, Any]:
    return {field: record.get(field) for field in WEB_FIELDS}


def _safe_run(name: str, fn: Any, target: Path) -> bool:
    """Run a single scraper fault-tolerantly so one outage doesn't break the sync."""
    try:
        fn(target)
        return target.exists() and target.stat().st_size > 2
    except Exception as exc:  # noqa: BLE001
        print(f"[Incremental] Warning: {name} scraper failed ({exc}); keeping existing raw data if available.")
        return False


def diff_and_apply(
    existing_web_path: Path,
    staged_full_path: Path,
    output_full_path: Path,
    output_web_path: Path,
    report_path: Path,
) -> dict[str, Any]:
    """Compare staged records against existing records and apply only changes."""
    staged_full: list[dict[str, Any]] = json.loads(staged_full_path.read_text(encoding="utf-8"))
    staged_web = [_to_web_record(r) for r in staged_full]

    if existing_web_path.exists():
        existing_web: list[dict[str, Any]] = json.loads(existing_web_path.read_text(encoding="utf-8"))
    else:
        existing_web = []

    existing_by_id = {str(r["id"]): r for r in existing_web if r.get("id") is not None}
    staged_by_id = {str(r["id"]): r for r in staged_web if r.get("id") is not None}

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
            # Keep the exact previous record object untouched
            merged_web.append(prev)

    for rec_id in existing_by_id:
        if rec_id not in staged_by_id:
            removed_ids.append(rec_id)

    has_changes = bool(added_ids or updated_ids or removed_ids)

    report = {
        "checked_at_utc": datetime.now(timezone.utc).isoformat(),
        "has_changes": has_changes,
        "total_existing": len(existing_web),
        "total_staged": len(staged_web),
        "added_count": len(added_ids),
        "updated_count": len(updated_ids),
        "unchanged_count": len(unchanged_ids),
        "removed_count": len(removed_ids),
        "added_ids": added_ids[:50],
        "updated_ids": updated_ids[:50],
        "removed_ids": removed_ids[:50],
    }

    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")

    if has_changes:
        output_full_path.parent.mkdir(parents=True, exist_ok=True)
        output_full_path.write_text(
            json.dumps(staged_full, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
        output_web_path.parent.mkdir(parents=True, exist_ok=True)
        output_web_path.write_text(
            json.dumps(merged_web, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
        print(
            f"[Incremental] Applied changes: +{len(added_ids)} added, "
            f"~{len(updated_ids)} updated, -{len(removed_ids)} removed, "
            f"{len(unchanged_ids)} unchanged."
        )
    else:
        print(f"[Incremental] No changes detected across {len(unchanged_ids)} records. Files left untouched.")

    return report


def run(skip_scrape: bool = False) -> dict[str, Any]:
    raw_dir = Path("data/raw")
    raw_dir.mkdir(parents=True, exist_ok=True)

    if not skip_scrape:
        _safe_run("vikaspedia", scrape_vikaspedia.run, raw_dir / "vikaspedia_raw.json")
        _safe_run("nsp", scrape_nsp.run, raw_dir / "nsp_raw.json")
        _safe_run("state_central", scrape_state_and_central.run, raw_dir / "state_central_raw.json")
        _safe_run("buddy4study", scrape_buddy4study.run, raw_dir / "buddy4study_raw.json")

    with tempfile.TemporaryDirectory() as tmp_dir:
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
        )
