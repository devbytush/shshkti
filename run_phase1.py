"""Phase 1 Orchestrator: Run multiple trusted scrapers and build unified Shshkti JSON."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from scrapers import (
    incremental_update,
    merge_and_enrich,
    preprocess,
    scrape_buddy4study,
    scrape_nsp,
    scrape_state_and_central,
    scrape_vikaspedia,
)


def export_web_dataset(source_path: Path, output_path: Path) -> None:
    records = json.loads(source_path.read_text(encoding="utf-8"))
    fields = (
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
    web_records = [{field: record.get(field) for field in fields} for record in records]
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        json.dumps(web_records, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(f"[Web] Exported {len(web_records)} scraped records to {output_path}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Shshkti Phase 1 Data Scraping Pipeline")
    parser.add_argument(
        "--only",
        choices=["vikaspedia", "nsp", "buddy4study", "state_central", "merge"],
        help="Run only one stage",
    )
    parser.add_argument("--skip-scrape", action="store_true", help="Only run merge & enrich on existing raw JSON")
    parser.add_argument(
        "--incremental",
        action="store_true",
        help="Run fault-tolerant scrape/merge and only write records that changed",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Run incremental diff and print summary without modifying live files or reports",
    )
    args = parser.parse_args()

    if args.incremental or args.dry_run:
        incremental_update.run(skip_scrape=args.skip_scrape, dry_run=args.dry_run)
        return

    raw_dir = Path("data/raw")
    raw_dir.mkdir(parents=True, exist_ok=True)

    if not args.skip_scrape:
        if args.only in (None, "vikaspedia"):
            scrape_vikaspedia.run(raw_dir / "vikaspedia_raw.json")
        if args.only in (None, "nsp"):
            scrape_nsp.run(raw_dir / "nsp_raw.json")
        if args.only in (None, "state_central"):
            scrape_state_and_central.run(raw_dir / "state_central_raw.json")
        if args.only in (None, "buddy4study"):
            scrape_buddy4study.run(raw_dir / "buddy4study_raw.json")

    if args.only in (None, "merge") or args.skip_scrape:
        merge_and_enrich.run(
            raw_dir=raw_dir,
            output_json=Path("data/shshkti_schemes.json"),
            report_json=Path("data/dataset_report.json"),
        )
        preprocess.run(
            input_path=Path("data/shshkti_schemes.json"),
            output_path=Path("data/shshkti_schemes.json"),
            report_path=Path("data/dataset_report.json"),
        )
        export_web_dataset(
            Path("data/shshkti_schemes.json"),
            Path("web/public/scrapedSchemes.json"),
        )


if __name__ == "__main__":
    main()
