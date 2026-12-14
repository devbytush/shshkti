"""Scraper 3: Buddy4Study Indian scholarships for women & girls (and govt scholarships)."""

from __future__ import annotations

import json
import re
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any

import requests
from bs4 import BeautifulSoup

from scrapers.schema import (
    INDIAN_STATES_AND_UTS,
    clean_text,
    infer_category_and_tags,
    is_women_relevant,
    normalize_state,
    slugify,
)

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}


def _html_to_points(html_str: str, limit: int = 12) -> list[str]:
    if not html_str:
        return []
    soup = BeautifulSoup(html_str, "lxml")
    items: list[str] = []
    for li in soup.find_all("li"):
        t = clean_text(li.get_text(" "))
        if t and len(t) > 4:
            items.append(t[:350])
    if not items:
        for p in soup.find_all(["p", "div"]):
            if p.find(["p", "li"]):
                continue
            t = clean_text(p.get_text(" "))
            if t and len(t) > 6:
                items.append(t[:350])
    if not items:
        t = clean_text(soup.get_text(" "))
        if t:
            items.append(t[:350])
    # Deduplicate preserving order
    out, seen = [], set()
    for it in items:
        low = it.lower()
        if low not in seen:
            seen.add(low)
            out.append(it)
        if len(out) >= limit:
            break
    return out


def _parse_scholarship_obj(sch: dict[str, Any], source_url: str) -> dict[str, Any] | None:
    if not sch or not isinstance(sch, dict):
        return None
    if sch.get("isDeleted"):
        return None

    title = clean_text(sch.get("scholarshipName") or "")
    if not title:
        return None

    # Country check: keep India or India-targeted scholarships
    countries = [
        clean_text((c.get("country") or {}).get("name") or "")
        for c in (sch.get("scholarshipSourceCountries") or [])
        if isinstance(c, dict)
    ]
    countries = [c for c in countries if c]
    if countries and not any(c.lower() == "india" for c in countries):
        return None

    # Extract structured rules
    rule_map: dict[str, list[str]] = {}
    for sr in sch.get("scholarshipRules") or []:
        rule = sr.get("rule") or {}
        rt = ((rule.get("ruletype") or {}).get("ruleType") or "").lower()
        rv = clean_text(rule.get("ruleValue") or "")
        if rt and rv:
            rule_map.setdefault(rt, []).append(rv)

    genders = rule_map.get("gender", [])
    states = rule_map.get("state", [])
    providers = rule_map.get("scholarship_provider", [])
    levels = rule_map.get("level", [])
    classes = rule_map.get("class", [])
    specials = rule_map.get("special", [])

    # Exclude male-only scholarships
    if genders and all(g.lower() == "male" for g in genders):
        return None

    body_list = sch.get("scholarshipBodyMultilinguals") or []
    body = body_list[0] if body_list and isinstance(body_list[0], dict) else {}
    multi_list = sch.get("scholarshipMultilinguals") or []
    multi = multi_list[0] if multi_list and isinstance(multi_list[0], dict) else {}

    intro_pts = _html_to_points(body.get("introduction") or "", limit=4)
    elig_pts = _html_to_points(body.get("eligibility") or "", limit=12)
    ben_pts = _html_to_points(body.get("benifit") or body.get("benefit") or "", limit=10)
    doc_pts = _html_to_points(body.get("required_document") or "", limit=12)
    apply_pts = _html_to_points(body.get("howToApply") or "", limit=10)

    applicable_for = clean_text(multi.get("applicableFor") or "")
    purpose_award = clean_text(multi.get("purposeAward") or "")
    if purpose_award and not ben_pts:
        ben_pts = [purpose_award]
    if applicable_for and not elig_pts:
        elig_pts = [applicable_for]

    blob = " ".join([title, applicable_for, purpose_award] + intro_pts + elig_pts + ben_pts)
    is_rel, target_gender = is_women_relevant(title, blob, genders)

    # Check if exclusively female via Buddy4Study rules
    if genders and all(g.lower() == "female" for g in genders):
        target_gender = "Women & Girls Only"
        is_rel = True

    is_govt = any("government" in p.lower() for p in providers)
    # Keep if women-specific OR Indian government scholarship open to women
    if not is_rel and not is_govt:
        return None
    if not is_rel and is_govt:
        target_gender = "Open to All (Includes Women)"

    # Determine State
    state = "All India"
    indian_states_lower = {s.lower(): s for s in INDIAN_STATES_AND_UTS}
    for st in states:
        if st.lower() in indian_states_lower:
            state = indian_states_lower[st.lower()]
            break
    if state == "All India":
        state = normalize_state(f"{title} {' '.join(states)}")

    # Provider & Level
    provider_name = ""
    if sch.get("scholarshipProviders"):
        p0 = sch["scholarshipProviders"][0]
        provider_name = clean_text(p0.get("providerAddress") or multi.get("providerName") or "")
    if not provider_name:
        provider_name = ", ".join(providers) or "Scholarship Provider"

    if any("central" in p.lower() for p in providers):
        level = "Central"
    elif any("state" in p.lower() for p in providers) or state != "All India":
        level = "State"
    elif is_govt:
        level = "Central"
    else:
        level = "Private / Corporate / NGO"

    opp_type = clean_text(sch.get("oppurtunityType") or "Scholarship")
    scheme_type = "Fellowship" if "fellowship" in (title + " " + opp_type).lower() else "Scholarship"

    raw_tags = levels[:2] + classes[:3] + specials[:3] + providers[:2]
    cat, subcats, tags = infer_category_and_tags(title, blob, raw_tags, scheme_type)

    # Official URL: prefer non-buddy4study Apply online / Official website links
    official_url = None
    website_links = sch.get("scholarshipWebsiteLinks") or []
    # Sort so 'Apply online link' / 'Official' come before 'Media Link'
    def _link_priority(wl: dict[str, Any]) -> int:
        u = (wl.get("url") or "").lower()
        tname = ((wl.get("type") or {}).get("name") or "").lower()
        if not u.startswith("http") or "buddy4study.com" in u:
            return 99
        if "apply" in tname:
            return 0
        if "official" in tname or "website" in tname:
            return 1
        if "media" in tname:
            return 5
        return 2

    ranked_links = sorted(website_links, key=_link_priority)
    for wl in ranked_links:
        u = clean_text(wl.get("url") or "")
        if u.startswith("http") and "buddy4study.com" not in u.lower():
            official_url = u
            break

    # Fallback: scan HTML body sections (howToApply, contactDetails, moreDetails) for external links
    if not official_url:
        for html_field in ("howToApply", "moreDetails", "contactDetails", "instruction"):
            raw_html = body.get(html_field) or ""
            for ext_u in re.findall(r'https?://[^\s"\'<>)]+', raw_html):
                low_u = ext_u.lower().rstrip(".,;")
                if not any(skip in low_u for skip in ["buddy4study.com", "cloudfront.net", "youtube.com", "youtu.be", "facebook.com", "twitter.com", "instagram.com"]):
                    official_url = ext_u.rstrip(".,;")
                    break
            if official_url:
                break

    # Fallback for known govt portal prefixes in title
    if not official_url:
        tl = title.lower()
        if tl.startswith("nsp ") or "national scholarship portal" in " ".join(apply_pts).lower():
            official_url = "https://scholarships.gov.in/"
        elif "maharashtra" in tl and ("mahadbt" in " ".join(apply_pts).lower() or "freeship" in tl or "tuition fee" in tl):
            official_url = "https://mahadbt.maharashtra.gov.in/"

    deadline = clean_text(sch.get("deadlineDate") or "")
    is_inf = bool(sch.get("infiniteDeadline") or sch.get("isInfiniteDeadline"))
    if is_inf:
        deadline = "Ongoing / Always Open"
        status = "Ongoing"
    elif deadline:
        status = "Open" if deadline >= "2026-12-01" else "Check Official Portal"
    else:
        deadline = "Check Official Portal"
        status = "Check Official Portal"

    summary = " ".join(intro_pts[:2])[:480]
    if not summary:
        summary = f"{title} ({applicable_for or 'Scholarship for eligible students'}). Award: {purpose_award or 'Financial scholarship support'}."

    return {
        "id": slugify(f"b4s-{title}"),
        "title": title,
        "type": scheme_type,
        "target_gender": target_gender,
        "category": cat,
        "subcategories": subcats,
        "tags": tags,
        "level": level,
        "state": state,
        "ministry_or_provider": provider_name[:140],
        "summary": summary,
        "benefits": ben_pts,
        "eligibility": elig_pts,
        "documents_required": doc_pts,
        "application_process": apply_pts,
        "application_mode": "Online",
        "status": status,
        "deadline": deadline,
        "official_url": official_url,
        "sources": ["Buddy4Study"],
        "source_urls": [source_url],
    }


def _fetch_b4s_page(url: str) -> dict[str, Any] | None:
    try:
        r = requests.get(url, headers=HEADERS, timeout=16)
        if r.status_code != 200:
            return None
        m = re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', r.text)
        if not m:
            return None
        data = json.loads(m.group(1))
        sch_wrap = (data.get("props") or {}).get("pageProps", {}).get("scholarship") or {}
        sch = sch_wrap.get("scholarship")
        if sch:
            return _parse_scholarship_obj(sch, url)
        # Check brandPage fallback
        bp = sch_wrap.get("brandPage")
        if isinstance(bp, dict) and bp.get("title"):
            title = clean_text(bp.get("title") or "")
            desc = clean_text(BeautifulSoup(bp.get("description") or "", "lxml").get_text(" "))
            is_rel, tg = is_women_relevant(title, desc)
            if is_rel:
                cat, subcats, tags = infer_category_and_tags(title, desc, ["Scholarship"], "Scholarship")
                return {
                    "id": slugify(f"b4s-{title}"),
                    "title": title,
                    "type": "Scholarship",
                    "target_gender": tg,
                    "category": cat,
                    "subcategories": subcats,
                    "tags": tags,
                    "level": "Private / Corporate / NGO",
                    "state": normalize_state(f"{title} {desc}"),
                    "ministry_or_provider": title,
                    "summary": desc[:480],
                    "benefits": [],
                    "eligibility": [],
                    "documents_required": [],
                    "application_process": ["Visit the scholarship portal page for active cycle details and online form."],
                    "application_mode": "Online",
                    "status": "Check Official Portal",
                    "deadline": "Check Official Portal",
                    "official_url": None,
                    "sources": ["Buddy4Study"],
                    "source_urls": [url],
                }
        return None
    except Exception:
        return None


def run(output_path: Path, max_workers: int = 16) -> list[dict[str, Any]]:
    urls: list[str] = []
    seen = set()
    for sm in ["sitemap1.xml", "sitemap11.xml"]:
        print(f"[Buddy4Study] Fetching {sm}...")
        r = requests.get(f"https://www.buddy4study.com/{sm}", headers=HEADERS, timeout=20)
        if r.status_code != 200:
            continue
        locs = re.findall(r"<loc>(.*?)</loc>", r.text)
        for u in locs:
            if ("/scholarship/" in u or "/page/" in u) and not u.endswith("/qna") and u not in seen:
                seen.add(u)
                urls.append(u)

    print(f"[Buddy4Study] Crawling {len(urls)} scholarship/brand pages with {max_workers} workers...")
    records: list[dict[str, Any]] = []
    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        futs = {pool.submit(_fetch_b4s_page, u): u for u in urls}
        for fut in as_completed(futs):
            rec = fut.result()
            if rec:
                records.append(rec)

    print(f"[Buddy4Study] Extracted {len(records)} India women/govt scholarships.")
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(records, indent=2, ensure_ascii=False), encoding="utf-8")
    return records


if __name__ == "__main__":
    run(Path("data/raw/buddy4study_raw.json"))
