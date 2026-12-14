"""Scraper 4: Central Govt Flagship Schemes (Wikipedia + StandUpMitra) & State WCD Portals."""

from __future__ import annotations

import json
import re
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup

from scrapers.schema import (
    clean_text,
    infer_category_and_tags,
    is_women_relevant,
    normalize_state,
    slugify,
)

HEADERS = {"User-Agent": "ShshktiDataCollector/1.0 (https://github.com/shshkti)"}


def _extract_structured_points(soup_container: BeautifulSoup) -> dict[str, list[str]]:
    """Heuristically extract overview, benefits, eligibility, documents, and application process from HTML."""
    out: dict[str, list[str]] = {
        "overview": [],
        "benefits": [],
        "eligibility": [],
        "documents": [],
        "process": [],
    }
    mode = "overview"
    for el in soup_container.find_all(["h1", "h2", "h3", "h4", "h5", "strong", "p", "li", "tr"]):
        if el.name in ("h1", "h2", "h3", "h4", "h5"):
            ht = clean_text(el.get_text(" ")).lower()
            if "eligib" in ht or "criteria" in ht or "who can" in ht:
                mode = "eligibility"
            elif "benefit" in ht or "assistance" in ht or "quantum" in ht or "financial" in ht or "pattern" in ht:
                mode = "benefits"
            elif "document" in ht or "enclosure" in ht:
                mode = "documents"
            elif "apply" in ht or "procedure" in ht or "process" in ht:
                mode = "process"
            elif "objective" in ht or "intro" in ht or "about" in ht:
                mode = "overview"
        elif el.name == "li":
            t = clean_text(el.get_text(" "))
            if t and len(t) > 6 and len(out[mode]) < 10:
                out[mode].append(t[:320])
        elif el.name == "p":
            if el.find_parent("li"):
                continue
            t = clean_text(el.get_text(" "))
            if t and len(t) > 20 and len(out[mode]) < 8:
                out[mode].append(t[:350])
        elif el.name == "tr":
            cells = [clean_text(c.get_text(" ")) for c in el.find_all(["th", "td"])]
            cells = [c for c in cells if c]
            if len(cells) >= 2 and len(out[mode]) < 10:
                out[mode].append(" — ".join(cells[:3])[:320])
    return out


def _scrape_state_portal(
    base_url: str,
    state_name: str,
    ministry_name: str,
    link_filter_fn,
    content_selectors: list[str],
) -> list[dict[str, Any]]:
    records: list[dict[str, Any]] = []
    try:
        r = requests.get(base_url, headers=HEADERS, timeout=15)
        if r.status_code != 200:
            return []
        soup = BeautifulSoup(r.text, "lxml")
        targets: list[tuple[str, str]] = []
        seen_urls = set()
        for a in soup.find_all("a", href=True):
            href = urljoin(base_url, a["href"].strip())
            title = clean_text(a.get_text(" "))
            if not title or len(title) < 4 or href in seen_urls or href.endswith(".pdf"):
                continue
            if link_filter_fn(title, href):
                seen_urls.add(href)
                targets.append((title, href))

        def fetch_one(title: str, url: str) -> dict[str, Any] | None:
            try:
                ru = requests.get(url, headers=HEADERS, timeout=15)
                if ru.status_code != 200:
                    return None
                su = BeautifulSoup(ru.text, "lxml")
                container = None
                for sel in content_selectors:
                    cand = su.select_one(sel)
                    if cand and len(cand.get_text(" ", strip=True)) > 120:
                        container = cand
                        break
                if not container:
                    return None
                pts = _extract_structured_points(container)
                full_text = clean_text(container.get_text(" "))
                is_rel, tg = is_women_relevant(title, full_text[:2000])
                if not is_rel:
                    # Since it's from State WCD Department, check if it's women-focused
                    if any(w in title.lower() for w in ["women", "girl", "widow", "matr", "kanya", "beti", "hostel", "marriage", "ladli", "mahila"]):
                        tg = "Women & Girls Only"
                    else:
                        return None

                summary = " ".join(pts["overview"][:2])[:450] or full_text[:350]
                scheme_type = "Scholarship" if "scholarship" in title.lower() else "Scheme"
                cat, subcats, tags = infer_category_and_tags(title, full_text[:2500], [state_name, "State WCD"], scheme_type)
                return {
                    "id": slugify(f"{state_name}-{title}"),
                    "title": title,
                    "type": scheme_type,
                    "target_gender": tg,
                    "category": cat,
                    "subcategories": subcats,
                    "tags": tags,
                    "level": "State",
                    "state": state_name,
                    "ministry_or_provider": ministry_name,
                    "summary": summary,
                    "benefits": pts["benefits"],
                    "eligibility": pts["eligibility"],
                    "documents_required": pts["documents"],
                    "application_process": pts["process"] or [f"Apply through {ministry_name} portal or nearest district WCD office."],
                    "application_mode": "Online & Offline",
                    "status": "Ongoing",
                    "deadline": "Ongoing / Check State Portal",
                    "official_url": url,
                    "sources": [f"{state_name} WCD Portal"],
                    "source_urls": [url],
                }
            except Exception:
                return None

        with ThreadPoolExecutor(max_workers=6) as pool:
            futs = [pool.submit(fetch_one, t, u) for t, u in targets[:35]]
            for f in as_completed(futs):
                rec = f.result()
                if rec:
                    records.append(rec)
    except Exception as e:
        print(f"[StatePortal] {state_name} warning: {e}")
    return records


def scrape_standup_india() -> list[dict[str, Any]]:
    url = "https://www.standupmitra.in/Home/SUISchemes"
    try:
        r = requests.get(url, headers=HEADERS, timeout=15)
        if r.status_code != 200:
            return []
        soup = BeautifulSoup(r.text, "lxml")
        txt = clean_text(soup.get_text(" "))
        if "Stand-Up India" not in txt:
            return []
        return [{
            "id": "stand-up-india-scheme",
            "title": "Stand-Up India Scheme for Women & SC/ST Entrepreneurs",
            "short_title": "Stand-Up India",
            "type": "Financial / Loan",
            "target_gender": "Open to All (Includes Women)",
            "category": "Entrepreneurship & Employment",
            "subcategories": ["Financial Assistance & Welfare"],
            "tags": ["Entrepreneurship & Loan", "Women Empowerment", "SC / ST / OBC / Minority", "MSME", "Greenfield Enterprise"],
            "level": "Central",
            "state": "All India",
            "ministry_or_provider": "Ministry of Finance, Dept. of Financial Services (SIDBI)",
            "summary": "Facilitates bank loans between ₹10 lakh and ₹1 crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one Woman borrower per bank branch for setting up a greenfield enterprise in manufacturing, services, agri-allied, or trading.",
            "benefits": [
                "Composite bank loan from ₹10 Lakh up to ₹1 Crore (inclusive of term loan and working capital).",
                "Covers up to 85% of project cost (10% borrower margin + up to 15% convergence subsidy).",
                "Repayment period up to 7 years with maximum moratorium of 18 months.",
                "Credit guarantee support through CGFSI and RuPay debit card for working capital.",
            ],
            "eligibility": [
                "Women entrepreneurs and SC/ST entrepreneurs aged 18 years and above.",
                "Loans only for greenfield (first-time) projects in manufacturing, services, agri-allied, or trading sectors.",
                "In case of non-individual enterprises, at least 51% shareholding and controlling stake must be held by SC/ST or Woman entrepreneur.",
                "Borrower should not be in default to any bank/financial institution.",
            ],
            "documents_required": [
                "Identity & Address Proof (Aadhaar, PAN, Voter ID)",
                "Project Report / Business Plan",
                "Proof of Category / Gender & Shareholding (for company/partnership)",
                "Bank Statement & Property/Collateral or CGTMSE details",
                "Udyam / Business Registration & Rent/Ownership Agreement",
            ],
            "application_process": [
                "Register online on standupmitra.in or visit any Scheduled Commercial Bank branch / Lead District Manager.",
                "Complete Project Readiness / Handholding via StandUpMitra portal if needed.",
                "Submit loan application with business plan and KYC documents.",
            ],
            "application_mode": "Online & Offline",
            "status": "Ongoing",
            "deadline": "Ongoing / Year-round",
            "official_url": url,
            "sources": ["Stand-Up India Portal (Govt. of India)"],
            "source_urls": [url],
        }]
    except Exception:
        return []


WIKI_OFFICIAL_PORTAL_MAP = {
    "sukanya samridhi": "https://www.nsiindia.gov.in/",
    "sukanya samriddhi": "https://www.nsiindia.gov.in/",
    "ujjwala yojana": "https://www.pmuy.gov.in/",
    "pm poshan": "https://pmposhan.education.gov.in/",
    "kasturba gandhi balika": "https://samagra.education.gov.in/kgbv.html",
    "matritva vandana": "https://pmmvy.wcd.gov.in/",
    "integrated child development": "https://wcd.gov.in/",
    "national creche": "https://wcd.gov.in/",
    "national social assistance": "https://nsap.nic.in/",
    "beti bachao": "https://wcd.gov.in/",
    "mahila samman": "https://www.indiapost.gov.in/",
    "swadhar": "https://missionshakti.wcd.gov.in/",
}


def _fetch_wiki_scheme_details(row_info: dict[str, Any]) -> dict[str, Any] | None:
    title = row_info["title"]
    wiki_url = row_info.get("wiki_url")
    summary = row_info.get("summary", "")
    official_url = None
    for k, v in WIKI_OFFICIAL_PORTAL_MAP.items():
        if k in title.lower():
            official_url = v
            break
    extra_text = summary
    if wiki_url:
        try:
            r = requests.get(wiki_url, headers=HEADERS, timeout=12)
            if r.status_code == 200:
                soup = BeautifulSoup(r.text, "lxml")
                # First 2 content paragraphs
                paras = []
                for p in soup.select("#mw-content-text .mw-parser-output > p"):
                    pt = clean_text(p.get_text(" "))
                    if pt and len(pt) > 40:
                        paras.append(pt)
                    if len(paras) >= 2:
                        break
                if paras:
                    summary = " ".join(paras)[:500]
                extra_text = clean_text(soup.select_one("#mw-content-text").get_text(" "))[:4000] if soup.select_one("#mw-content-text") else summary
                # Check infobox and external links for official gov.in link
                if not official_url:
                    for a in soup.select(".infobox a.external[href], .external.text[href], #mw-content-text a.external[href]"):
                        href = a.get("href", "")
                        if any(d in href.lower() for d in [".gov.in", ".nic.in", ".org.in"]) and "archive.org" not in href.lower():
                            official_url = href
                            break
        except Exception:
            pass

    blob = f"{title} {row_info.get('sector', '')} {row_info.get('ministry', '')} {extra_text}"
    is_rel, tg = is_women_relevant(title, blob)
    if not is_rel:
        return None

    scheme_type = "Scholarship" if "scholarship" in blob.lower() else ("Financial / Loan" if any(k in title.lower() for k in ["mudra", "sukanya", "samman", "bima", "pension"]) else "Scheme")
    cat, subcats, tags = infer_category_and_tags(title, blob, [row_info.get("sector", "")], scheme_type)

    return {
        "id": slugify(title),
        "title": title,
        "type": scheme_type,
        "target_gender": tg,
        "category": cat,
        "subcategories": subcats,
        "tags": tags,
        "level": "Central",
        "state": "All India",
        "ministry_or_provider": row_info.get("ministry") or "Government of India",
        "summary": summary[:500],
        "benefits": [],
        "eligibility": [],
        "documents_required": [],
        "application_process": [
            f"Check official scheme guidelines and apply via {official_url}"
            if official_url
            else "Check official Central Ministry / State portal or nearest CSC / bank branch."
        ],
        "application_mode": "Online & Offline",
        "status": "Ongoing",
        "deadline": "Ongoing / Check Official Portal",
        "official_url": official_url,
        "sources": ["Wikipedia Central Schemes Index"],
        "source_urls": [u for u in [wiki_url, official_url] if u],
    }


def scrape_wikipedia_central_schemes() -> list[dict[str, Any]]:
    url = "https://en.wikipedia.org/wiki/List_of_schemes_of_the_government_of_India"
    print("[Wikipedia] Fetching Central Government Schemes list...")
    r = requests.get(url, headers=HEADERS, timeout=20)
    if r.status_code != 200:
        return []
    soup = BeautifulSoup(r.text, "lxml")
    table = soup.select_one("table.wikitable")
    if not table:
        return []

    rows_info: list[dict[str, Any]] = []
    for tr in table.select("tr")[1:]:
        cols = tr.find_all(["td", "th"])
        if len(cols) < 6:
            continue
        title = re.sub(r"\[\d+\]", "", clean_text(cols[0].get_text(" ")))
        a = cols[0].find("a", href=True)
        wiki_url = urljoin(url, a["href"]) if a and a["href"].startswith("/wiki/") else None
        ministry = clean_text(cols[2].get_text(" "))
        sector = clean_text(cols[4].get_text(" "))
        summary = re.sub(r"\[\d+\]", "", clean_text(cols[5].get_text(" ")))
        if title:
            rows_info.append({
                "title": title,
                "wiki_url": wiki_url,
                "ministry": ministry,
                "sector": sector,
                "summary": summary,
            })

    records: list[dict[str, Any]] = []
    with ThreadPoolExecutor(max_workers=10) as pool:
        futs = [pool.submit(_fetch_wiki_scheme_details, ri) for ri in rows_info]
        for fut in as_completed(futs):
            rec = fut.result()
            if rec:
                records.append(rec)
    print(f"[Wikipedia] Extracted {len(records)} women-relevant Central schemes.")
    return records


def run(output_path: Path) -> list[dict[str, Any]]:
    all_records: list[dict[str, Any]] = []

    print("[State&Central] Scraping Haryana WCD...")
    all_records.extend(_scrape_state_portal(
        "https://wcdhry.gov.in/schemes-for-women/",
        "Haryana",
        "Women & Child Development Dept., Govt. of Haryana",
        lambda t, h: "wcdhry.gov.in/schemes-for-women/" in h and h.rstrip("/") != "https://wcdhry.gov.in/schemes-for-women",
        [".entry-content", "main", "#main-content"],
    ))

    print("[State&Central] Scraping Delhi WCD...")
    all_records.extend(_scrape_state_portal(
        "https://wcd.delhi.gov.in/",
        "Delhi",
        "Dept. of Women & Child Development, Govt. of NCT of Delhi",
        lambda t, h: "wcd.delhi.gov.in/wcd/" in h and any(k in (t + " " + h).lower() for k in ["scheme", "pension", "widow", "ladli", "lakhpati", "matru", "hostel", "grant", "distress", "atrocities"]),
        [".region-content", ".node__content", ".field--name-body"],
    ))

    print("[State&Central] Scraping Tamil Nadu Social Welfare & Women Empowerment...")
    all_records.extend(_scrape_state_portal(
        "https://tnsocialwelfare.tn.gov.in/",
        "Tamil Nadu",
        "Social Welfare & Women Empowerment Dept., Govt. of Tamil Nadu",
        lambda t, h: "tnsocialwelfare.tn.gov.in/en/" in h and any(k in h.lower() for k in ["girl", "women", "woman", "marriage", "widow", "cradle", "beti"]),
        [".region-content", ".node__content", ".field--name-body"],
    ))

    print("[State&Central] Scraping Stand-Up India...")
    all_records.extend(scrape_standup_india())

    all_records.extend(scrape_wikipedia_central_schemes())

    print(f"[State&Central] Total extracted: {len(all_records)} records.")
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(all_records, indent=2, ensure_ascii=False), encoding="utf-8")
    return all_records


if __name__ == "__main__":
    run(Path("data/raw/state_central_raw.json"))
