"""Phase 1 Orchestrator: Run multiple trusted scrapers and build unified Shshkti JSON."""

from __future__ import annotations

import argparse
from pathlib import Path

from scrapers import (
    merge_and_enrich,
    preprocess,
    scrape_buddy4study,
    scrape_nsp,
    scrape_state_and_central,
    scrape_vikaspedia,
)


def main() -> None:
    parser = argparse.ArgumentParser(description="Shshkti Phase 1 Data Scraping Pipeline")
    parser.add_argument(
        "--only",
        choices=["vikaspedia", "nsp", "buddy4study", "state_central", "merge"],
        help="Run only one stage",
    )
    parser.add_argument("--skip-scrape", action="store_true", help="Only run merge & enrich on existing raw JSON")
    args = parser.parse_args()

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


if __name__ == "__main__":
    main()
