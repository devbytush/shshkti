"""Scraper 1: Vikaspedia (Govt of India MeitY/C-DAC) women schemes & scholarships."""

from __future__ import annotations

import json
import re
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any
from urllib.parse import unquote

import requests
from bs4 import BeautifulSoup

from scrapers.schema import (
    clean_text,
    infer_category_and_tags,
    is_women_relevant,
    normalize_state,
    slugify,
)

HEADERS = {"User-Agent": "ShshktiDataCollector/1.0 (Educational/Public-Schemes)"}

NON_SCHEME_PATTERNS = [
    r"international.*day",
    r"success stories",
    r"from-financial-",
    r"from-barriers-",
    r"from-a-rural-",
    r"gender concepts",
    r"forms of sexual harassment",
    r"marital rape",
    r"women in parliament",
    r"national institutes",
    r"violence against women",
    r"dropping out of school.*reasons",
    r"child adoption process",
    r"counselling provisions",
    r"overview of child protection",
    r"take home ration - good practices",
    r"meera didi se poocho",
    r"key provisions.*labour laws",
    r"central adoption resource authority",
    r"children in india",
    r"zero-tolerance",
    r"cyber shikshaa",
    r"complaint and legal assistance",
]


def _is_non_scheme_article(url: str, title: str) -> bool:
    combined = f"{url.lower()} {title.lower()}"
    return any(re.search(pat, combined) for pat in NON_SCHEME_PATTERNS)


def _extract_sections(html_content: str) -> tuple[dict[str, list[str]], list[str]]:
    """Parse Vikaspedia HTML into structured sections and external official links."""
    soup = BeautifulSoup(html_content or "", "lxml")
    sections: dict[str, list[str]] = {}
    current_sec = "overview"
    sections[current_sec] = []

    links: list[str] = []
    for a in soup.find_all("a", href=True):
        href = a["href"].strip()
        if href.startswith("http") and not any(bad in href.lower() for bad in ["vikaspedia.in", "youtube.com", "youtu.be"]):
            links.append(href)
    # Also scan plain text for .gov.in / .nic.in / .org.in URLs
    plain = soup.get_text(" ")
    for m in re.findall(r'(?:https?://)?\b[a-z0-9.-]+\.(?:gov|nic|org)\.in(?:/[^\s,;)<>"]*)?', plain, flags=re.IGNORECASE):
        u = m if m.startswith("http") else f"https://{m}"
        u = u.rstrip(".,;)")
        if "vikaspedia" not in u.lower() and u not in links:
            links.append(u)

    for el in soup.find_all(["h1", "h2", "h3", "h4", "p", "li", "tr"]):
        if el.name in ("h1", "h2", "h3", "h4"):
            sec_title = clean_text(el.get_text(" ")).lower()
            sec_title = re.sub(r"^\d+\.\s*", "", sec_title)
            if "benefit" in sec_title or "assistance" in sec_title or "grant" in sec_title or "fellowship amount" in sec_title:
                current_sec = "benefits"
            elif "eligib" in sec_title or "who can apply" in sec_title or "criteria" in sec_title:
                current_sec = "eligibility"
            elif "document" in sec_title:
                current_sec = "documents"
            elif "apply" in sec_title or "procedure" in sec_title or "registration" in sec_title or "process" in sec_title:
                current_sec = "process"
            elif "introduction" in sec_title or "objective" in sec_title or "overview" in sec_title or "about" in sec_title:
                current_sec = "overview"
            elif "link" in sec_title or "contact" in sec_title or "portal" in sec_title:
                current_sec = "links"
            elif "faq" in sec_title:
                current_sec = "faq"
            else:
                current_sec = "other"
            sections.setdefault(current_sec, [])
        elif el.name == "li":
            txt = clean_text(el.get_text(" "))
            if txt and len(txt) > 3:
                sections.setdefault(current_sec, []).append(txt)
        elif el.name == "p":
            # Avoid duplicating text inside li
            if el.find_parent("li"):
                continue
            txt = clean_text(el.get_text(" "))
            if txt and len(txt) > 8:
                sections.setdefault(current_sec, []).append(txt)
        elif el.name == "tr":
            cells = [clean_text(c.get_text(" ")) for c in el.find_all(["th", "td"])]
            cells = [c for c in cells if c]
            if len(cells) >= 2:
                row_txt = ": ".join(cells[:2])
                if row_txt not in sections.get(current_sec, []):
                    sections.setdefault(current_sec, []).append(row_txt)

    return sections, links


def _pick_official_url(links: list[str], fallback_url: str | None = None) -> str | None:
    for lnk in links:
        low = lnk.lower()
        if any(d in low for d in [".gov.in", ".nic.in", ".org.in", "scholarships.gov.in", "myscheme.gov.in"]):
            return lnk
    return links[0] if links else fallback_url


def _fetch_vikaspedia_page(url: str) -> dict[str, Any] | None:
    try:
        r = requests.get(url, headers=HEADERS, timeout=18)
        if r.status_code != 200:
            return None
        m = re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', r.text)
        if not m:
            return None
        data = json.loads(m.group(1))
        pp = data.get("props", {}).get("pageProps", {})
        pc = pp.get("ssrPageContent") or {}
        if not pc or not isinstance(pc, dict):
            return None

        title = clean_text(pc.get("title", ""))
        if not title or _is_non_scheme_article(url, title):
            return None

        summary = clean_text(pc.get("summery") or pc.get("summary") or "")
        html_body = pc.get("content") or ""
        sections, ext_links = _extract_sections(html_body)

        if not summary and sections.get("overview"):
            summary = " ".join(sections["overview"][:2])[:450]

        breadcrumbs = pp.get("ssrBreadcrumbs") or []
        crumb_text = " ".join(b.get("title", "") for b in breadcrumbs)
        full_blob = " ".join(
            [summary, crumb_text]
            + sections.get("overview", [])
            + sections.get("benefits", [])
            + sections.get("eligibility", [])
            + sections.get("documents", [])
        )

        # Keep if it's clearly a scheme/scholarship/welfare program AND women-relevant
        is_rel, target_gender = is_women_relevant(title, full_blob)
        is_explicit_women_section = (
            "schemes-for-women" in url.lower()
            or "women-development" in url.lower()
            or "girl-child-welfare" in url.lower()
        )
        if not is_rel and not is_explicit_women_section:
            return None

        # Ensure it's actually a scheme/scholarship/yojana/initiative rather than generic info
        scheme_markers = [
            "scheme", "yojana", "scholarship", "fellowship", "mission", "abhiyan",
            "program", "programme", "portal", "loan", "assistance", "pension",
            "hostel", "centre", "center", "helpline", "didi", "certificate", "fund",
            "nidhi", "allowance", "protection", "incentive", "empowerment", "grant",
        ]
        if not any(mk in (title + " " + url).lower() for mk in scheme_markers) and "schemesall" not in url.lower():
            if not sections.get("eligibility") and not sections.get("benefits"):
                return None

        state = normalize_state(f"{crumb_text} {title} {url}")
        level = "State" if state != "All India" or "state-specific" in url.lower() else "Central"

        is_schol = any(k in (title + " " + url).lower() for k in ["scholarship", "fellowship", "stipend"])
        scheme_type = "Fellowship" if "fellowship" in title.lower() else ("Scholarship" if is_schol else "Scheme")
        if any(k in title.lower() for k in ["loan", "mudra", "savings certificate", "swarnima"]):
            scheme_type = "Financial / Loan"

        raw_tags = list(pp.get("ssrRelatedKeywords") or pc.get("relatedKeywords") or [])
        cat, subcats, tags = infer_category_and_tags(title, full_blob, raw_tags, scheme_type)

        # Deduplicate list fields
        def dedup_list(items: list[str], limit: int = 12) -> list[str]:
            out, seen = [], set()
            for it in items:
                it_c = clean_text(it)
                if it_c and it_c.lower() not in seen and len(it_c) > 4:
                    seen.add(it_c.lower())
                    out.append(it_c[:350])
                if len(out) >= limit:
                    break
            return out

        benefits = dedup_list(sections.get("benefits", []))
        eligibility = dedup_list(sections.get("eligibility", []))
        documents = dedup_list(sections.get("documents", []))
        process = dedup_list(sections.get("process", []))

        app_blob = " ".join(process).lower()
        if "online" in app_blob and "offline" in app_blob:
            app_mode = "Online & Offline"
        elif "offline" in app_blob or "anganwadi" in app_blob or "bank branch" in app_blob:
            app_mode = "Offline"
        else:
            app_mode = "Online"

        ministry = f"Government of {state}" if state != "All India" else "Government of India"
        if "women and child" in full_blob.lower():
            ministry = f"Dept. of Women & Child Development, {state}" if state != "All India" else "Ministry of Women & Child Development, Govt. of India"

        return {
            "id": slugify(f"{title}-{state}" if state != "All India" else title),
            "title": title,
            "type": scheme_type,
            "target_gender": "Women & Girls Only" if is_explicit_women_section else target_gender,
            "category": cat,
            "subcategories": subcats,
            "tags": tags,
            "level": level,
            "state": state,
            "ministry_or_provider": ministry,
            "summary": summary[:500],
            "benefits": benefits,
            "eligibility": eligibility,
            "documents_required": documents,
            "application_process": process,
            "application_mode": app_mode,
            "status": "Ongoing",
            "deadline": "Ongoing / Check Official Portal",
            "official_url": _pick_official_url(ext_links, None),
            "sources": ["Vikaspedia (Govt. of India)"],
            "source_urls": [url],
        }
    except Exception:
        return None


def scrape_vikaspedia_myscheme_index() -> list[dict[str, Any]]:
    """Query Vikaspedia's public myScheme search index for additional women schemes."""
    queries = [
        "women", "girl", "mahila", "kanya", "beti", "widow",
        "maternity", "ladli", "shg", "lakhpati", "matru", "nari", "scholarship",
    ]
    seen_slugs: set[str] = set()
    records: list[dict[str, Any]] = []

    for q in queries:
        for page in range(1, 4):
            try:
                url = f"https://data.vikaspedia.in/api/public/search/myScheme?term={q}&lgn=en&pageno={page}&size=50"
                r = requests.get(url, headers=HEADERS, timeout=15)
                if r.status_code != 200:
                    break
                items = r.json()
                if not items or not isinstance(items, list):
                    break
                for it in items:
                    slug = it.get("slug") or ""
                    name = clean_text(it.get("schemeName") or "")
                    if not slug or not name or slug in seen_slugs:
                        continue
                    seen_slugs.add(slug)
                    tags_raw = it.get("tags") or []
                    blob = f"{name} {' '.join(tags_raw)}"
                    is_rel, target_gender = is_women_relevant(name, blob)
                    if not is_rel:
                        continue
                    state = normalize_state(blob)
                    scheme_type = "Scholarship" if "scholarship" in blob.lower() else ("Fellowship" if "fellowship" in blob.lower() else "Scheme")
                    cat, subcats, tags = infer_category_and_tags(name, blob, tags_raw, scheme_type)
                    records.append({
                        "id": slugify(name),
                        "title": name,
                        "short_title": clean_text(it.get("schemeShortTitle") or "") or None,
                        "type": scheme_type,
                        "target_gender": target_gender,
                        "category": cat,
                        "subcategories": subcats,
                        "tags": tags,
                        "level": "State" if state != "All India" else "Central",
                        "state": state,
                        "ministry_or_provider": f"Government of {state}" if state != "All India" else "Government of India (myScheme)",
                        "summary": f"{name} ({', '.join(tags_raw[:5])}).",
                        "benefits": [],
                        "eligibility": [],
                        "documents_required": [],
                        "application_process": ["Apply via official myScheme.gov.in portal or concerned state/central portal."],
                        "application_mode": "Online",
                        "status": "Ongoing",
                        "deadline": "Check Official Portal",
                        "official_url": f"https://www.myscheme.gov.in/schemes/{slug}",
                        "sources": ["myScheme Index via Vikaspedia"],
                        "source_urls": [f"https://www.myscheme.gov.in/schemes/{slug}"],
                    })
                if len(items) < 50:
                    break
            except Exception:
                break
    return records


def run(output_path: Path, max_workers: int = 12) -> list[dict[str, Any]]:
    print("[Vikaspedia] Fetching sitemap...")
    r = requests.get("https://en.vikaspedia.in/sitemap.xml", headers=HEADERS, timeout=25)
    r.raise_for_status()
    all_urls = re.findall(r"<loc>(.*?)</loc>", r.text)

    candidate_kws = [
        "schemes-for-women", "women-and-child-development", "scholarships-and-fellowships",
        "women", "woman", "girl", "mahila", "kanya", "beti", "matru", "matritva",
        "ladli", "ladki", "lakshmi", "nari", "vidhwa", "widow", "maternity",
        "shakti", "sakhi", "didi", "anganwadi", "sukanya", "kishori", "stree",
        "janani", "ujjwala", "scholarship", "fellowship", "subhadra", "maiya",
    ]
    target_urls = []
    seen_u = set()
    for u in all_urls:
        low = unquote(u).lower()
        if ("/schemesall/" in low or "women-and-child-development" in low or "scholarships" in low or any(k in low for k in candidate_kws)):
            if u not in seen_u and not _is_non_scheme_article(low, low):
                seen_u.add(u)
                target_urls.append(u)

    print(f"[Vikaspedia] Crawling {len(target_urls)} candidate pages with {max_workers} workers...")
    results: list[dict[str, Any]] = []
    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        futs = {pool.submit(_fetch_vikaspedia_page, u): u for u in target_urls}
        for fut in as_completed(futs):
            rec = fut.result()
            if rec:
                results.append(rec)

    print(f"[Vikaspedia] Extracted {len(results)} structured scheme/scholarship articles.")
    myscheme_recs = scrape_vikaspedia_myscheme_index()
    print(f"[Vikaspedia] Extracted {len(myscheme_recs)} records from myScheme search index.")

    combined = results + myscheme_recs
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(combined, indent=2, ensure_ascii=False), encoding="utf-8")
    return combined


if __name__ == "__main__":
    run(Path("data/raw/vikaspedia_raw.json"))
