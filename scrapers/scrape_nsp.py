"""Scraper 2: National Scholarship Portal (scholarships.gov.in) + Official Guidelines PDFs."""

from __future__ import annotations

import io
import json
import re
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any

import requests
from bs4 import BeautifulSoup
from pypdf import PdfReader

from scrapers.schema import (
    clean_text,
    infer_category_and_tags,
    is_women_relevant,
    normalize_state,
    slugify,
)

HEADERS = {"User-Agent": "ShshktiDataCollector/1.0"}


def _extract_pdf_text(url: str) -> str:
    if not url or not url.lower().endswith(".pdf"):
        return ""
    try:
        r = requests.get(url, headers=HEADERS, timeout=20)
        if r.status_code != 200 or not r.content:
            return ""
        reader = PdfReader(io.BytesIO(r.content))
        pages = []
        for p in reader.pages[:8]:
            t = p.extract_text() or ""
            if t:
                pages.append(t)
        return "\n".join(pages)
    except Exception:
        return ""


def _parse_pdf_sections(pdf_text: str) -> dict[str, list[str]]:
    """Extract eligibility, benefits, documents, and application info from NSP guidelines/FAQ PDFs."""
    if not pdf_text:
        return {}
    lines = [clean_text(ln) for ln in pdf_text.splitlines()]
    lines = [ln for ln in lines if ln and len(ln) > 3]

    out: dict[str, list[str]] = {
        "eligibility": [],
        "benefits": [],
        "documents": [],
        "process": [],
    }
    mode = "other"
    for ln in lines:
        low = ln.lower()
        if re.match(r"^q\.?\s*\d+", low):
            if "document" in low or "certificate" in low:
                mode = "documents"
            elif "eligib" in low:
                mode = "eligibility"
            elif "amount" in low or "benefit" in low or "rate" in low:
                mode = "benefits"
            elif "apply" in low:
                mode = "process"
            else:
                mode = "other"
            continue
        if any(k in low for k in ["eligibility", "who are eligible", "conditions for scholarship"]):
            mode = "eligibility"
            continue
        elif any(k in low for k in ["rate of scholarship", "quantum of assistance", "amount of scholarship", "benefits", "financial assistance"]):
            mode = "benefits"
            continue
        elif any(k in low for k in ["documents required", "certificates required", "enclosures", "required documents"]):
            mode = "documents"
            continue
        elif any(k in low for k in ["how to apply", "procedure for applying", "application procedure", "selection procedure"]):
            mode = "process"
            continue

        if mode in out and len(out[mode]) < 10:
            if len(ln) > 12:
                out[mode].append(ln[:320])

    # Fallback regex scans for amounts, income limits, and common documents
    if not out["benefits"]:
        for m in re.finditer(r"((?:Rs\.?|₹|INR)\s*[\d,]+[^.\n]{0,120})", pdf_text, flags=re.IGNORECASE):
            s = clean_text(m.group(1))
            if s not in out["benefits"] and len(out["benefits"]) < 6:
                out["benefits"].append(s)

    if not out["documents"]:
        doc_kws = [
            "Aadhaar", "Income Certificate", "Caste Certificate", "Marksheet",
            "Bonafide", "Bank Passbook", "Fee Receipt", "Domicile", "Disability Certificate",
            "Admission Letter", "Photograph",
        ]
        found_docs = [dk for dk in doc_kws if dk.lower() in pdf_text.lower()]
        if found_docs:
            out["documents"] = found_docs

    return out


def _process_nsp_item(item: dict[str, Any]) -> dict[str, Any]:
    spec_txt = _extract_pdf_text(item.get("spec_url", ""))
    faq_txt = _extract_pdf_text(item.get("faq_url", ""))
    combined_pdf = f"{spec_txt}\n{faq_txt}"
    parsed = _parse_pdf_sections(combined_pdf)

    title = item["title"]
    ministry = item["ministry"]
    blob = f"{title} {ministry} {combined_pdf[:3000]}"

    is_rel, target_gender = is_women_relevant(title, blob)
    # Pragati is strictly for Girls; other NSP central scholarships are open to all incl. women
    if "pragati" in title.lower() or "girl" in title.lower():
        target_gender = "Women & Girls Only"
    else:
        target_gender = "Open to All (Includes Women)"

    state = normalize_state(title)
    scheme_type = "Fellowship" if "fellowship" in title.lower() else "Scholarship"
    cat, subcats, tags = infer_category_and_tags(title, blob, [ministry, "NSP"], scheme_type)
    if "NSP" not in tags:
        tags.append("NSP Portal")

    deadline = item.get("close_date") or "Check NSP Portal"
    status = "Open" if item.get("close_date") else "Check Official Portal"

    process = parsed.get("process") or [
        "Complete One Time Registration (OTR) on scholarships.gov.in using Aadhaar.",
        "Log in to NSP Student Portal, select the scheme, and fill academic & bank details.",
        "Upload required documents and submit for Institute & State/Ministry verification.",
    ]

    docs = parsed.get("documents") or [
        "Aadhaar Card / OTR ID",
        "Previous Year Marksheet",
        "Family Income Certificate",
        "Bank Account Passbook (Aadhaar seeded)",
        "Institute Bonafide / Fee Receipt",
    ]

    summary = f"{title} offered by {ministry} via National Scholarship Portal (NSP)."
    if item.get("open_date") and item.get("close_date"):
        summary += f" Application window: {item['open_date']} to {item['close_date']}."

    return {
        "id": slugify(f"nsp-{title}"),
        "title": re.sub(r"\s*\((Merit|Welfare) Based Scheme\)\s*$", "", title, flags=re.IGNORECASE).strip(),
        "type": scheme_type,
        "target_gender": target_gender,
        "category": cat,
        "subcategories": subcats,
        "tags": tags,
        "level": "Central",
        "state": state,
        "ministry_or_provider": ministry,
        "summary": summary,
        "benefits": parsed.get("benefits", []) or ["Direct Benefit Transfer (DBT) scholarship assistance as per official NSP guidelines."],
        "eligibility": parsed.get("eligibility", []) or [f"Eligible Indian students meeting {ministry} scheme criteria."],
        "documents_required": docs,
        "application_process": process,
        "application_mode": "Online",
        "status": status,
        "deadline": deadline,
        "official_url": item.get("spec_url") or "https://scholarships.gov.in/All-Scholarships",
        "sources": ["National Scholarship Portal (NSP)"],
        "source_urls": [u for u in ["https://scholarships.gov.in/All-Scholarships", item.get("spec_url"), item.get("faq_url")] if u],
    }


def run(output_path: Path, max_workers: int = 8) -> list[dict[str, Any]]:
    print("[NSP] Fetching https://scholarships.gov.in/All-Scholarships ...")
    r = requests.get("https://scholarships.gov.in/All-Scholarships", headers=HEADERS, timeout=20)
    r.raise_for_status()
    soup = BeautifulSoup(r.text, "lxml")

    raw_items: list[dict[str, Any]] = []
    skip_menus = {"Students", "Institute", "Officers", "Public", "About NSP"}
    for item in soup.select(".accordion-item"):
        btn = item.select_one(".accordion-button")
        if not btn:
            continue
        ministry = clean_text(btn.get_text(" "))
        if not ministry or ministry in skip_menus:
            continue
        body = item.select_one(".accordion-body")
        if not body:
            continue
        for row in body.select(".row"):
            h6 = row.select_one("h6")
            if not h6:
                continue
            title = clean_text(h6.get_text(" "))
            if not title:
                continue
            spans_txt = " | ".join(clean_text(s.get_text(" ")) for s in row.select("span"))
            open_m = re.search(r"Open from\s*:\s*([\d-]+)", spans_txt, flags=re.IGNORECASE)
            close_m = re.search(r"Application\s*Open till\s*:\s*([\d-]+)", spans_txt, flags=re.IGNORECASE)
            spec_url, faq_url = "", ""
            for a in row.select("a[href]"):
                lbl = a.get_text(strip=True).lower()
                if "spec" in lbl:
                    spec_url = a["href"]
                elif "faq" in lbl:
                    faq_url = a["href"]
            raw_items.append({
                "ministry": ministry,
                "title": title,
                "open_date": open_m.group(1) if open_m else None,
                "close_date": close_m.group(1) if close_m else None,
                "spec_url": spec_url,
                "faq_url": faq_url,
            })

    print(f"[NSP] Found {len(raw_items)} schemes across ministries. Parsing official PDFs...")
    records: list[dict[str, Any]] = []
    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        futs = [pool.submit(_process_nsp_item, it) for it in raw_items]
        for fut in as_completed(futs):
            try:
                rec = fut.result()
                if rec:
                    records.append(rec)
            except Exception as exc:  # noqa: BLE001
                print(f"[NSP] Warning: skipped item due to parse error ({exc})")

    print(f"[NSP] Extracted {len(records)} NSP scholarships.")
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(records, indent=2, ensure_ascii=False), encoding="utf-8")
    return records


if __name__ == "__main__":
    run(Path("data/raw/nsp_raw.json"))
