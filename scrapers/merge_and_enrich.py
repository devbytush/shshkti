"""Script 5: Merge, deduplicate, enrich, and validate all scraped Shshkti records."""

from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

from scrapers.schema import (
    SchemeRecord,
    build_youtube_urls,
    clean_text,
    infer_category_and_tags,
    normalize_state,
    slugify,
)

NOISE_TITLES = {
    "schemes", "women schemes", "woman welfare", "state awards", "gender budget",
    "grant in aid schemes", "women empowerment cell & gender resource centre",
    "women welfare & empowerment cell (wec branch)", "state resource centre for women",
    "national institutes", "policies and acts", "legal awareness for women",
    "pro-woman initiatives", "women development", "girl child welfare",
    "marital rape", "women in parliament", "gender concepts",
    "general health awareness", "national girl child day", "schemes and legal awareness",
    "domestic violence act - 2005", "amfi report on women investors and distributors",
    "rapid reporting system for pc & pndt act", "tamil nadu state commission for women",
    "tamil nadu state policy for women 2024 (english)", "menstrual leave policy of karnataka",
    "public procurement policy (ppp) for mses order, 2012", "model foster care guidelines, 2024",
    "awareness on gender through community mobilization", "community awareness through mid media",
    "generating awareness on menstrual hygiene management",
    "delhi grants rules / vac / gia",
}

NOISE_TITLE_PATTERNS = [
    r"^guidelines for construction of",
    r"^operational guidelines of ",
    r"^amfi report ",
    r"\bcommission for women$",
    r"\bstate policy for women\b",
    r"\bmenstrual leave policy\b",
    r"\bact\s*[-–]?\s*\d{4}$",
]

NOISY_TAG_TOKENS = {
    "xii", "xi", "x", "ix", "girl", "girls", "woman", "women", "female", "male",
    "scheme", "schemes", "scheme information", "examination", "financial assistance",
    "scholarship", "fellowship", "application", "student", "students", "india",
    "government", "govt", "portal", "online", "offline", "benefits", "eligibility",
}


def _is_noise_title(title: str) -> bool:
    low = title.lower().strip()
    if low in NOISE_TITLES or len(low) < 4:
        return True
    return any(re.search(pat, low) for pat in NOISE_TITLE_PATTERNS)


def _join_wrapped_lines(items: list[str], limit: int = 12) -> list[str]:
    """Merge broken PDF lines that continue mid-sentence."""
    merged: list[str] = []
    for raw in items or []:
        c = clean_text(raw)
        if not c or len(c) < 3:
            continue
        if (
            merged
            and not re.match(r"^(\d+[\).\]]|[a-zA-Z]\)|[-•*]|\(|Note:|Rs\.|₹)", c)
            and (c[0].islower() or merged[-1].endswith((",", "or", "and", "of", "for", "to", "in", "the", "with", "year")))
            and len(merged[-1]) + len(c) < 340
        ):
            merged[-1] = f"{merged[-1]} {c}"
        else:
            merged.append(c)
    out: list[str] = []
    seen: set[str] = set()
    for it in merged:
        low = it.lower()
        if low not in seen:
            seen.add(low)
            out.append(it)
        if len(out) >= limit:
            break
    return out


def _clean_tags(tags: list[str]) -> list[str]:
    out: list[str] = []
    seen: set[str] = set()
    for t in tags:
        c = clean_text(t)
        if not c or len(c) <= 2 or len(c) > 34:
            continue
        low = c.lower()
        if low in NOISY_TAG_TOKENS or re.fullmatch(r"[\d\W]+", c):
            continue
        if low not in seen:
            seen.add(low)
            # Title-case pure lowercase tags from APIs
            if c.islower():
                c = c.title()
            out.append(c)
        if len(out) >= 8:
            break
    return out


def _norm_key(title: str, state: str) -> str:
    t = title.lower()
    t = re.sub(r"\b(of|in)\s+[a-z\s]+(govt|government)\b", "", t)
    t = re.sub(r"\b20\d{2}(-\d{2,4})?\b", "", t)
    t = re.sub(r"\b(scheme|yojana|programme|program)\b", "", t)
    t = re.sub(r"[^a-z0-9]+", " ", t).strip()
    return f"{state.lower()}::{t}"


def _token_jaccard(a: str, b: str) -> float:
    sa = set(a.split())
    sb = set(b.split())
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / len(sa | sb)


def _merge_lists(a: list[str], b: list[str], limit: int = 12) -> list[str]:
    out: list[str] = []
    seen: set[str] = set()
    for item in (a or []) + (b or []):
        c = clean_text(item)
        if not c or len(c) < 3:
            continue
        low = c.lower()
        if low not in seen:
            seen.add(low)
            out.append(c)
        if len(out) >= limit:
            break
    return out


AGGREGATOR_DOMAINS = ("buddy4study.com", "vikaspedia.in", "wikipedia.org", "youtube.com", "youtu.be")


def _is_aggregator_url(url: str | None) -> bool:
    if not url:
        return True
    low = url.lower()
    return any(d in low for d in AGGREGATOR_DOMAINS)


def _is_valid_http_url(url: str | None) -> bool:
    if not url:
        return False
    parsed = urlparse(url.strip())
    return parsed.scheme in ("http", "https") and bool(parsed.netloc)


def _pick_better_url(u1: str | None, u2: str | None) -> str | None:
    urls = [u for u in (u1, u2) if _is_valid_http_url(u) and not _is_aggregator_url(u)]
    if not urls:
        return None
    for u in urls:
        if any(d in u.lower() for d in [".gov.in", ".nic.in", ".org.in"]) and "myscheme.gov.in" not in u.lower():
            return u
    for u in urls:
        if "scholarships.gov.in" in u.lower() or "myscheme.gov.in" in u.lower():
            return u
    return urls[0]


def _merge_two(base: dict[str, Any], inc: dict[str, Any]) -> dict[str, Any]:
    # Prefer longer/cleaner summary
    if len(inc.get("summary") or "") > len(base.get("summary") or ""):
        base["summary"] = inc["summary"]

    # Prefer non-generic ministry
    if len(inc.get("ministry_or_provider") or "") > len(base.get("ministry_or_provider") or ""):
        if "Government of India" != inc.get("ministry_or_provider"):
            base["ministry_or_provider"] = inc["ministry_or_provider"]

    base["benefits"] = _merge_lists(base.get("benefits", []), inc.get("benefits", []), 12)
    base["eligibility"] = _merge_lists(base.get("eligibility", []), inc.get("eligibility", []), 12)
    base["documents_required"] = _merge_lists(base.get("documents_required", []), inc.get("documents_required", []), 12)
    base["application_process"] = _merge_lists(base.get("application_process", []), inc.get("application_process", []), 10)
    base["tags"] = _merge_lists(base.get("tags", []), inc.get("tags", []), 12)
    base["subcategories"] = _merge_lists(base.get("subcategories", []), inc.get("subcategories", []), 4)
    base["sources"] = _merge_lists(base.get("sources", []), inc.get("sources", []), 10)
    base["source_urls"] = _merge_lists(base.get("source_urls", []), inc.get("source_urls", []), 10)

    if inc.get("target_gender") == "Women & Girls Only":
        base["target_gender"] = "Women & Girls Only"
    if not base.get("short_title") and inc.get("short_title"):
        base["short_title"] = inc["short_title"]
    if base.get("status") in ("Check Official Portal", "Ongoing") and inc.get("status") == "Open":
        base["status"] = "Open"
        base["deadline"] = inc.get("deadline") or base.get("deadline")

    base["official_url"] = _pick_better_url(base.get("official_url"), inc.get("official_url"))
    return base


def run(raw_dir: Path, output_json: Path, report_json: Path) -> list[dict[str, Any]]:
    raw_files = [
        raw_dir / "vikaspedia_raw.json",
        raw_dir / "nsp_raw.json",
        raw_dir / "state_central_raw.json",
        raw_dir / "buddy4study_raw.json",
    ]
    all_raw: list[dict[str, Any]] = []
    for rf in raw_files:
        if rf.exists():
            data = json.loads(rf.read_text(encoding="utf-8"))
            print(f"[Merge] Loaded {len(data)} records from {rf.name}")
            all_raw.extend(data)

    merged_buckets: list[tuple[str, str, dict[str, Any]]] = []  # (state, norm_title_tokens, rec)
    exact_idx: dict[str, int] = {}

    for rec in all_raw:
        title = clean_text(rec.get("title") or "")
        if not title or _is_noise_title(title):
            continue
        state = normalize_state(rec.get("state") or title)
        rec["state"] = state
        nkey = _norm_key(title, state)
        ntoks = nkey.split("::", 1)[1]

        if nkey in exact_idx:
            idx = exact_idx[nkey]
            merged_buckets[idx] = (state, ntoks, _merge_two(merged_buckets[idx][2], rec))
            continue

        # Fuzzy token match within same state (or All India)
        matched_idx = None
        if len(ntoks.split()) >= 3:
            for idx, (b_state, b_toks, _) in enumerate(merged_buckets):
                if b_state == state and _token_jaccard(ntoks, b_toks) >= 0.85:
                    matched_idx = idx
                    break

        if matched_idx is not None:
            merged_buckets[matched_idx] = (
                state,
                ntoks,
                _merge_two(merged_buckets[matched_idx][2], rec),
            )
        else:
            exact_idx[nkey] = len(merged_buckets)
            merged_buckets.append((state, ntoks, rec))

    final_records: list[dict[str, Any]] = []
    seen_ids: set[str] = set()

    for _, _, rec in merged_buckets:
        title = clean_text(rec["title"])
        state = rec["state"]
        # Clean summary & join wrapped PDF lines
        summary = clean_text(re.sub(r"\s*Source:\s*\S+.*$", "", rec.get("summary") or "", flags=re.IGNORECASE))
        rec["summary"] = summary
        rec["benefits"] = _join_wrapped_lines(rec.get("benefits", []), 12)
        rec["eligibility"] = _join_wrapped_lines(rec.get("eligibility", []), 12)
        rec["documents_required"] = _join_wrapped_lines(rec.get("documents_required", []), 12)
        rec["application_process"] = _join_wrapped_lines(rec.get("application_process", []), 10)

        # Re-infer clean category & tags using full merged details
        blob = " ".join(
            [summary]
            + rec["benefits"]
            + rec["eligibility"]
            + rec["documents_required"]
        )
        cat, subcats, tags = infer_category_and_tags(title, blob, rec.get("tags", []), rec.get("type", "Scheme"))
        rec["category"] = cat
        rec["subcategories"] = subcats
        rec["tags"] = _clean_tags(tags)

        rec["official_url"] = _pick_better_url(rec.get("official_url"), None)
        yt_tut, yt_rec = build_youtube_urls(title, state, rec.get("type", "Scheme"))
        rec["youtube_tutorial_url"] = yt_tut
        rec["youtube_recent_url"] = yt_rec

        # Ensure unique deterministic ID
        base_id = slugify(f"{title}-{state}" if state != "All India" else title) or slugify(rec.get("id") or "scheme")
        uid = base_id
        counter = 2
        while uid in seen_ids:
            uid = f"{base_id}-{counter}"
            counter += 1
        seen_ids.add(uid)
        rec["id"] = uid

        validated = SchemeRecord(**rec).model_dump()
        final_records.append(validated)

    # Sort: Women & Girls Only first, then Central/State before Private, then completeness score, then title
    def sort_key(r: dict[str, Any]):
        tg_rank = 0 if r["target_gender"] == "Women & Girls Only" else 1
        lvl_rank = {"Central": 0, "State": 1, "Private / Corporate / NGO": 2}.get(r["level"], 3)
        completeness = -(
            (1 if r["benefits"] else 0)
            + (1 if r["eligibility"] else 0)
            + (1 if r["documents_required"] else 0)
            + (1 if r["application_process"] else 0)
        )
        return (tg_rank, lvl_rank, completeness, r["title"].lower())

    final_records.sort(key=sort_key)

    output_json.parent.mkdir(parents=True, exist_ok=True)
    output_json.write_text(json.dumps(final_records, indent=2, ensure_ascii=False), encoding="utf-8")

    # Build verification report
    total = len(final_records)
    report = {
        "total_records": total,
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
    report_json.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[Merge] Saved {total} validated records to {output_json}")
    print(f"[Merge] Report written to {report_json}")
    return final_records


if __name__ == "__main__":
    run(Path("data/raw"), Path("data/shshkti_schemes.json"), Path("data/dataset_report.json"))
