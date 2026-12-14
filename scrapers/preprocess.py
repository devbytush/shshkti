"""Preprocess Shshkti dataset: remove editorial noise, merge cross-state duplicates, and mark discontinued schemes."""

from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path
from typing import Any

from scrapers.merge_and_enrich import _merge_two
from scrapers.schema import SchemeRecord, build_youtube_urls, clean_text, slugify

EDITORIAL_NOISE_TITLES = {
    "overview of policies and acts",
    "how to approach legal services institutions for free legal aid?",
    "role of panchayat members in child protection",
    "the role of self-help groups in empowering rural india",
    "lunch with laadli",
    "mahila samman savings certificate : a comprehensive guide",
}

# Verified discontinued / closed / subsumed schemes as of Dec 2026
DISCONTINUED_RULES: list[dict[str, Any]] = [
    {
        "patterns": [r"mahila samman savings certificate"],
        "reason": "Closed for new investments after March 31, 2025 (existing accounts continue until 2-year maturity).",
        "replaced_by": "Sukanya Samriddhi Yojana / Post Office Term Deposits",
    },
    {
        "patterns": [r"\bswadhar\b"],
        "reason": "Standalone Swadhar Greh scheme was merged and restructured under Mission Shakti (Samarthya).",
        "replaced_by": "Shakti Sadan (Mission Shakti)",
    },
    {
        "patterns": [r"\bnai roshni\b"],
        "reason": "Subsumed into the Ministry of Minority Affairs umbrella scheme PM VIKAS.",
        "replaced_by": "PM VIKAS (Pradhan Mantri Virasat Ka Samvardhan)",
    },
    {
        "patterns": [r"\bbegum hazrat mahal\b"],
        "reason": "Discontinued as a standalone MAEF scheme; Ministry of Minority Affairs restructured scholarship streams.",
        "replaced_by": "Pre-Matric & Post-Matric Minority Scholarships (NSP)",
    },
    {
        "patterns": [r"\bnari shakti puraskar\b"],
        "reason": "Rationalized / discontinued as a standalone annual ministry award.",
        "replaced_by": None,
    },
    {
        "patterns": [r"\bjagananna amma vodi\b"],
        "reason": "Discontinued under its previous name in Andhra Pradesh and restructured by the state government.",
        "replaced_by": "Thalliki Vandanam (Andhra Pradesh)",
    },
    {
        "patterns": [r"\bjagananna vidya deevena\b"],
        "reason": "Previous Andhra Pradesh fee-reimbursement program restructured following policy transition.",
        "replaced_by": "Post-Matric Scholarship (Andhra Pradesh)",
    },
    {
        "patterns": [r"\bnua-o scholarship\b"],
        "reason": "2024 Odisha state scholarship program discontinued/replaced in subsequent state budgets.",
        "replaced_by": "Gopabandhu Sikhya Sahayata Yojana / State Scholarship Portal Odisha",
    },
    {
        "patterns": [r"\bsabla\b", r"rajiv gandhi scheme for empowerment of adolescent girls"],
        "reason": "Merged into the Scheme for Adolescent Girls (SAG) under Saksham Anganwadi & Poshan 2.0.",
        "replaced_by": "Scheme for Adolescent Girls (Poshan 2.0)",
    },
    {
        "patterns": [r"\bindira gandhi matritva sahyog yojana\b", r"\bigmsy\b"],
        "reason": "Subsumed and expanded nationwide as Pradhan Mantri Matru Vandana Yojana (PMMVY).",
        "replaced_by": "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    },
    {
        "patterns": [r"\bpadho pardesh\b", r"\bmaulana azad national fellowship\b"],
        "reason": "Discontinued by the Ministry of Minority Affairs from 2022-23 onwards.",
        "replaced_by": None,
    },
    {
        "patterns": [r"\brashtriya mahila kosh\b"],
        "reason": "Approved for closure / wound down by the Ministry of Women & Child Development.",
        "replaced_by": "DAY-NRLM / Stand-Up India / MUDRA Loans",
    },
    {
        "patterns": [r"\bmahila e-haat\b"],
        "reason": "Standalone portal discontinued; women SHGs are onboarded onto GeM, ONDC, and e-Saras.",
        "replaced_by": "e-Saras / GeM Women Entrepreneurship Portal",
    },
    {
        "patterns": [r"\bramalingaswami re-entry fellowship 2024-25\b"],
        "reason": "2024-25 fellowship cycle closed; check DBT India portal for new annual call notifications.",
        "replaced_by": "DBT Ramalingaswami Re-entry Fellowship (Upcoming Cycle)",
    },
]


def _canonical_dedup_key(title: str) -> str:
    t = title.lower()
    t = re.sub(r"\([^)]*\)", " ", t)
    t = re.sub(r"[:–-]\s*(national award|a comprehensive|scheme).*$", "", t)
    t = re.sub(r":.*$", "", t)
    t = re.sub(r"\b(scheme|yojana|programme|program|prakalpa)\b", " ", t)
    t = re.sub(r"\bof\s+[a-z\s]+(govt|government|state)\b", " ", t)
    t = re.sub(r"\b20\d{2}(-\d{2,4})?\b", " ", t)
    t = re.sub(r"[^a-z0-9]+", " ", t).strip()
    return t


def run(input_path: Path, output_path: Path, report_path: Path) -> list[dict[str, Any]]:
    raw_data: list[dict[str, Any]] = json.loads(input_path.read_text(encoding="utf-8"))
    print(f"[Preprocess] Loaded {len(raw_data)} records from {input_path}")

    # 1. Remove editorial noise & clean citation brackets
    cleaned: list[dict[str, Any]] = []
    for rec in raw_data:
        title = clean_text(rec.get("title") or "")
        if not title or title.lower() in EDITORIAL_NOISE_TITLES:
            continue
        # Clean Wikipedia [ 145 ] [ 98 ] citations in summary
        summary = re.sub(r"\[\s*\d+\s*\]", "", rec.get("summary") or "")
        rec["summary"] = clean_text(summary)
        cleaned.append(rec)

    # 2. Cross-state / suffix deduplication:
    # Merge entries with the same canonical title where at least one has state == "All India"
    # OR both have the exact same state. Keep distinct state-by-state entries (e.g. IGNWPS in Punjab vs Ladakh).
    buckets: list[dict[str, Any]] = []
    key_to_indices: dict[str, list[int]] = {}

    # Sort so specific state records and richer records come before bare myScheme index entries
    cleaned.sort(key=lambda r: (1 if r.get("state") == "All India" else 0, -len(r.get("benefits", [])), -len(r.get("eligibility", []))))

    for rec in cleaned:
        ckey = _canonical_dedup_key(rec["title"])
        # Preserve distinct variants like Technical Degree vs Diploma or Rural vs Urban
        variant = ""
        tl = rec["title"].lower()
        for v in ["technical degree", "technical diploma", "rural", "urban", "ug students", "pg and phd", "class 10", "class 12", "scheduled caste", "for women entrepreneurs", "for working women", "maternity loan"]:
            if v in tl:
                variant = v
                break
        full_ckey = f"{ckey}::{variant}"

        merged_done = False
        for idx in key_to_indices.get(full_ckey, []):
            existing = buckets[idx]
            same_state = existing["state"] == rec["state"]
            one_is_all_india = existing["state"] == "All India" or rec["state"] == "All India"
            if same_state or one_is_all_india:
                preferred_state = existing["state"] if existing["state"] != "All India" else rec["state"]
                merged = _merge_two(existing, rec)
                merged["state"] = preferred_state
                if preferred_state != "All India" and merged.get("level") == "Central":
                    merged["level"] = "State"
                # Prefer cleaner/fuller title without trailing "2023" or ": A Comprehensive Guide"
                if len(rec["title"]) < len(merged["title"]) and "guide" in merged["title"].lower():
                    merged["title"] = rec["title"]
                buckets[idx] = merged
                merged_done = True
                break

        if not merged_done:
            key_to_indices.setdefault(full_ckey, []).append(len(buckets))
            buckets.append(rec)

    # 3. Mark Discontinued schemes & expired scholarship cycles
    final_records: list[dict[str, Any]] = []
    seen_ids: set[str] = set()
    discontinued_count = 0
    cycle_closed_count = 0

    for rec in buckets:
        title = rec["title"]
        tl = title.lower()
        blob = " ".join([title, rec.get("summary") or ""] + rec.get("benefits", []) + rec.get("eligibility", [])).lower()

        is_disc = False
        disc_reason = None
        replaced_by = None

        for rule in DISCONTINUED_RULES:
            if any(re.search(pat, tl) for pat in rule["patterns"]):
                is_disc = True
                disc_reason = rule["reason"]
                replaced_by = rule.get("replaced_by")
                break

        # Also check explicit textual discontinuation phrases in summary/eligibility
        if not is_disc and re.search(r"\b(scheme has been discontinued|has been discontinued|scheme is discontinued|no longer operational|permanently closed)\b", blob):
            is_disc = True
            disc_reason = "Marked as discontinued or closed in official source documentation."

        if is_disc:
            rec["status"] = "Discontinued"
            rec["is_discontinued"] = True
            rec["discontinued_reason"] = disc_reason
            rec["replaced_by"] = replaced_by
            if "Discontinued" not in rec.get("tags", []):
                rec["tags"] = (rec.get("tags") or [])[:7] + ["Discontinued"]
            discontinued_count += 1
        else:
            rec["is_discontinued"] = False
            rec["discontinued_reason"] = None
            rec["replaced_by"] = None
            dl = str(rec.get("deadline") or "")
            # Check if a dated cycle deadline is older than 2026-06
            if re.match(r"^20(1\d|2[0-5]|26-0[1-5])", dl):
                rec["status"] = "Cycle Closed"
                cycle_closed_count += 1

        # Clean FAQ boilerplate lines from list fields
        def _clean_items(items: list[str]) -> list[str]:
            out_items = []
            for it in items or []:
                s = re.sub(r"^(Ans|Answer)\s*:\s*", "", clean_text(it), flags=re.IGNORECASE).strip()
                if not s or len(s) < 5:
                    continue
                if re.match(r"^(followings? may be the reasons|q\.?\s*\d+)", s, flags=re.IGNORECASE):
                    continue
                out_items.append(s)
            return out_items

        rec["benefits"] = _clean_items(rec.get("benefits", []))
        rec["eligibility"] = _clean_items(rec.get("eligibility", []))
        rec["documents_required"] = _clean_items(rec.get("documents_required", []))
        rec["application_process"] = _clean_items(rec.get("application_process", []))

        # Ensure Central/State ministries aren't tagged Private / Corporate / NGO
        mp_low = (rec.get("ministry_or_provider") or "").lower()
        if rec.get("level") == "Private / Corporate / NGO" and any(
            k in mp_low for k in ["ministry of", "government of india", "govt. of india", "aicte", "ugc", "department of empowerment", "department of science", "department of biotechnology"]
        ):
            rec["level"] = "Central" if rec.get("state") == "All India" else "State"

        # Refresh YouTube tutorial URLs with final title & state
        yt_tut, yt_rec = build_youtube_urls(rec["title"], rec["state"], rec.get("type", "Scheme"))
        rec["youtube_tutorial_url"] = yt_tut
        rec["youtube_recent_url"] = yt_rec

        # Ensure unique ID
        base_id = slugify(f"{rec['title']}-{rec['state']}" if rec["state"] != "All India" else rec["title"]) or "scheme"
        uid = base_id
        c = 2
        while uid in seen_ids:
            uid = f"{base_id}-{c}"
            c += 1
        seen_ids.add(uid)
        rec["id"] = uid

        final_records.append(SchemeRecord(**rec).model_dump())

    # Sort: Active Women & Girls Only first -> Open to All -> Discontinued at bottom (still searchable/filterable!)
    def sort_key(r: dict[str, Any]):
        disc_rank = 1 if r["is_discontinued"] else 0
        status_rank = {"Open": 0, "Ongoing": 1, "Upcoming": 2, "Check Official Portal": 3, "Cycle Closed": 4, "Discontinued": 5}.get(r["status"], 3)
        tg_rank = 0 if r["target_gender"] == "Women & Girls Only" else 1
        richness = -(len(r["benefits"]) + len(r["eligibility"]) + len(r["documents_required"]))
        return (disc_rank, tg_rank, status_rank, richness, r["title"].lower())

    final_records.sort(key=sort_key)

    output_path.write_text(json.dumps(final_records, indent=2, ensure_ascii=False), encoding="utf-8")

    report = {
        "total_records": len(final_records),
        "discontinued_count": discontinued_count,
        "cycle_closed_count": cycle_closed_count,
        "by_status": dict(Counter(r["status"] for r in final_records)),
        "by_type": dict(Counter(r["type"] for r in final_records)),
        "by_target_gender": dict(Counter(r["target_gender"] for r in final_records)),
        "by_level": dict(Counter(r["level"] for r in final_records)),
        "by_category": dict(Counter(r["category"] for r in final_records)),
        "by_state": dict(Counter(r["state"] for r in final_records).most_common(40)),
        "by_source": dict(Counter(s for r in final_records for s in r["sources"])),
        "completeness": {
            "with_summary": sum(1 for r in final_records if r["summary"]),
            "with_benefits": sum(1 for r in final_records if r["benefits"]),
            "with_eligibility": sum(1 for r in final_records if r["eligibility"]),
            "with_documents": sum(1 for r in final_records if r["documents_required"]),
            "with_application_process": sum(1 for r in final_records if r["application_process"]),
            "with_official_url": sum(1 for r in final_records if r["official_url"]),
            "with_youtube_tutorial_url": sum(1 for r in final_records if r["youtube_tutorial_url"]),
        },
    }
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[Preprocess] Final records: {len(final_records)} | Discontinued: {discontinued_count} | Cycle Closed: {cycle_closed_count}")
    return final_records


if __name__ == "__main__":
    run(
        input_path=Path("data/shshkti_schemes.json"),
        output_path=Path("data/shshkti_schemes.json"),
        report_path=Path("data/dataset_report.json"),
    )
