"""Unified schema, normalization, categorization, and YouTube tutorial link builders."""

from __future__ import annotations

import re
from typing import Literal, Optional
from urllib.parse import quote_plus
from pydantic import BaseModel, Field


INDIAN_STATES_AND_UTS = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry",
]

STATE_ALIASES = {
    "orissa": "Odisha",
    "keralam": "Kerala",
    "nct of delhi": "Delhi",
    "new delhi": "Delhi",
    "pondicherry": "Puducherry",
    "uttaranchal": "Uttarakhand",
    "jammu & kashmir": "Jammu and Kashmir",
    "andaman & nicobar": "Andaman and Nicobar Islands",
    "daman and diu": "Dadra and Nagar Haveli and Daman and Diu",
    "dadra and nagar haveli": "Dadra and Nagar Haveli and Daman and Diu",
    "telangana state": "Telangana",
    "pan india": "All India",
    "india": "All India",
    "national": "All India",
    "central": "All India",
}

CATEGORIES = [
    "Education & Scholarships",
    "Entrepreneurship & Employment",
    "Financial Assistance & Welfare",
    "Health, Maternity & Nutrition",
    "Safety, Legal & Protection",
    "Skill Development & Training",
    "Housing, Agriculture & Rural",
    "Social Security & Pension",
]


class SchemeRecord(BaseModel):
    id: str
    title: str
    short_title: Optional[str] = None
    type: Literal["Scheme", "Scholarship", "Fellowship", "Financial / Loan"] = "Scheme"
    target_gender: Literal["Women & Girls Only", "Open to All (Includes Women)"] = "Women & Girls Only"
    category: str = "Financial Assistance & Welfare"
    subcategories: list[str] = Field(default_factory=list)
    tags: list[str] = Field(default_factory=list)
    level: Literal["Central", "State", "Private / Corporate / NGO"] = "Central"
    state: str = "All India"
    ministry_or_provider: str = ""
    summary: str = ""
    benefits: list[str] = Field(default_factory=list)
    eligibility: list[str] = Field(default_factory=list)
    documents_required: list[str] = Field(default_factory=list)
    application_process: list[str] = Field(default_factory=list)
    application_mode: Literal["Online", "Offline", "Online & Offline"] = "Online"
    status: Literal["Open", "Ongoing", "Upcoming", "Cycle Closed", "Discontinued", "Check Official Portal"] = "Ongoing"
    is_discontinued: bool = False
    discontinued_reason: Optional[str] = None
    replaced_by: Optional[str] = None
    deadline: Optional[str] = None
    official_url: Optional[str] = None
    youtube_tutorial_url: str = ""
    youtube_recent_url: str = ""
    sources: list[str] = Field(default_factory=list)
    source_urls: list[str] = Field(default_factory=list)


def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")[:90]


def clean_text(text: Optional[str]) -> str:
    if not text:
        return ""
    text = text.replace("\xa0", " ").replace("\u200b", "")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def normalize_state(text: str) -> str:
    if not text:
        return "All India"
    low = text.lower().strip()
    for alias, canonical in STATE_ALIASES.items():
        if re.search(rf"\b{re.escape(alias)}\b", low):
            if canonical != "All India":
                return canonical
    for st in INDIAN_STATES_AND_UTS:
        if re.search(rf"\b{re.escape(st.lower())}\b", low):
            return st
    return "All India"


def build_youtube_urls(title: str, state: str = "All India", scheme_type: str = "Scheme") -> tuple[str, str]:
    """
    Build modified YouTube tutorial search URLs with YouTube search filter (`sp`).
    - Primary (`sp=EgIQAQ%3D%3D`): Type = Video, Sort = Relevance (cleanest step-by-step tutorials).
    - Recent (`sp=EgQIBRAB`): Type = Video, Upload date = This year (latest application cycle walkthroughs).
    """
    clean_title = re.sub(r"\s*\([^)]*Scheme\)\s*$", "", title, flags=re.IGNORECASE).strip()
    clean_title = re.sub(r"\s+", " ", clean_title)
    suffix = "online apply eligibility documents"
    if state and state != "All India" and state.lower() not in clean_title.lower():
        query = f"how to apply {clean_title} {state} {suffix}"
    else:
        query = f"how to apply {clean_title} {suffix}"
    encoded = quote_plus(query)
    tutorial_url = f"https://www.youtube.com/results?search_query={encoded}&sp=EgIQAQ%3D%3D"
    recent_url = f"https://www.youtube.com/results?search_query={encoded}&sp=EgQIBRAB"
    return tutorial_url, recent_url


def infer_category_and_tags(
    title: str,
    text_blob: str,
    raw_tags: list[str] | None = None,
    scheme_type: str = "Scheme",
) -> tuple[str, list[str], list[str]]:
    """Infer primary category, subcategories, and clean searchable tags."""
    combined = f"{title} {text_blob} {' '.join(raw_tags or [])}".lower()

    scores: dict[str, int] = {c: 0 for c in CATEGORIES}
    keyword_map = {
        "Education & Scholarships": [
            "scholarship", "fellowship", "tuition", "stipend", "student", "school",
            "college", "university", "ug ", "pg ", "phd", "merit", "post-matric",
            "pre-matric", "hostel", "degree", "diploma", "technical education",
            "girl child education", "beti padhao", "pragati", "stem", "academic",
        ],
        "Entrepreneurship & Employment": [
            "entrepreneur", "business", "startup", "mudra", "stand-up", "stand up",
            "msme", "enterprise", "self-employment", "loan", "credit", "shg",
            "self help group", "lakhpati didi", "drone didi", "uydogini", "udyogini",
            "mahila e-haat", "bima sakhi", "employment", "rozgar", "working women",
        ],
        "Health, Maternity & Nutrition": [
            "maternity", "pregnant", "lactating", "matru", "janani", "nutrition",
            "poshan", "anganwadi", "health", "hospital", "delivery", "menstrual",
            "sanitary", "anemia", "asha", "ayushman", "medical", "motherhood",
        ],
        "Safety, Legal & Protection": [
            "safety", "helpline", "181", "one stop centre", "sakhi", "violence",
            "harassment", "acid", "rape", "rescue", "shelter", "swadhar", "ujjawala",
            "trafficking", "legal aid", "protection", "dowry", "child marriage",
            "rehabilitation", "distress", "nirbhaya",
        ],
        "Skill Development & Training": [
            "skill", "training", "vocational", "iti", "apprenticeship", "tailoring",
            "sewing", "digital literacy", "cyber", "coaching", "upskilling",
            "capacity building", "stipendiary training", "stree", "step ",
        ],
        "Financial Assistance & Welfare": [
            "financial assistance", "cash", "grant", "marriage", "kanya", "ladli",
            "ladki", "maiya", "subhadra", "lakshmi", "gruha lakshmi", "sukanya",
            "savings", "deposit", "subsidy", "ration", "bank", "benefit transfer",
            "dbt", "monthly allowance", "assistance",
        ],
        "Housing, Agriculture & Rural": [
            "housing", "awas", "home", "rural", "kisan", "farmer", "agriculture",
            "dairy", "livestock", "fisheries", "solar", "lpg", "ujjwala yojana",
            "sanitation", "toilet", "water",
        ],
        "Social Security & Pension": [
            "pension", "widow", "vidhwa", "destitute", "senior citizen", "old age",
            "disability", "divyang", "insurance", "bima", "social security",
        ],
    }

    for cat, kws in keyword_map.items():
        for kw in kws:
            if kw in combined:
                scores[cat] += 2 if kw in title.lower() else 1

    if scheme_type in ("Scholarship", "Fellowship"):
        scores["Education & Scholarships"] += 4

    ranked = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    primary = ranked[0][0] if ranked[0][1] > 0 else "Financial Assistance & Welfare"
    subcats = [c for c, sc in ranked[1:3] if sc >= 2]

    # Build clean normalized tags
    tag_rules = [
        ("Girl Child", ["girl child", "kanya", "beti", "balika", "ladli", "ladki"]),
        ("Women Empowerment", ["women empowerment", "mahila", "nari", "shakti", "didi"]),
        ("Higher Education", ["college", "university", "graduation", "ug ", "pg ", "undergraduate", "postgraduate", "phd", "degree", "diploma"]),
        ("School Education", ["school", "class 9", "class 10", "class 11", "class 12", "pre-matric", "matric"]),
        ("STEM & Technical", ["engineering", "technical", "stem", "science", "technology", "aicte", "medical", "mbbs"]),
        ("Maternity & Motherhood", ["pregnant", "maternity", "lactating", "matru", "janani", "mother"]),
        ("Widow & Destitute", ["widow", "vidhwa", "destitute", "divorced", "abandoned", "single woman"]),
        ("SC / ST / OBC / Minority", ["sc", "st", "obc", "minority", "scheduled caste", "scheduled tribe", "ebc", "begum"]),
        ("Low Income / BPL / EWS", ["bpl", "below poverty", "ews", "economically weaker", "family income", "low income"]),
        ("Entrepreneurship & Loan", ["loan", "entrepreneur", "startup", "business", "msme", "mudra", "self-employment", "credit"]),
        ("Self-Help Group (SHG)", ["shg", "self help group", "self-help group", "lakhpati didi"]),
        ("Skill Training", ["skill", "training", "vocational", "coaching"]),
        ("Financial Aid / DBT", ["dbt", "direct benefit", "monthly", "stipend", "financial assistance", "allowance", "fixed deposit"]),
        ("Marriage Assistance", ["marriage", "vivah", "kalyana"]),
        ("Safety & Legal Aid", ["helpline", "violence", "shelter", "one stop", "legal", "acid", "rescue"]),
        ("Health & Nutrition", ["nutrition", "poshan", "health", "hospital", "insurance"]),
        ("Pension & Insurance", ["pension", "bima", "insurance"]),
        ("Differently Abled", ["disability", "disabled", "divyang", "specially abled"]),
        ("Single Girl Child", ["single girl child"]),
        ("Merit Based", ["merit"]),
        ("Rural Women", ["rural", "gramin", "village", "panchayat", "farmer", "kisan"]),
    ]

    tags: list[str] = []
    for tag_label, kws in tag_rules:
        for kw in kws:
            if len(kw) <= 3:
                if re.search(rf"\b{re.escape(kw)}\b", combined):
                    tags.append(tag_label)
                    break
            elif kw in combined:
                tags.append(tag_label)
                break

    if raw_tags:
        for rt in raw_tags:
            rt_clean = clean_text(rt)
            if rt_clean and len(rt_clean) <= 32 and rt_clean not in tags:
                tags.append(rt_clean)

    # Deduplicate preserving order, cap at 10
    seen = set()
    final_tags = []
    for t in tags:
        tl = t.lower()
        if tl not in seen:
            seen.add(tl)
            final_tags.append(t)
        if len(final_tags) >= 10:
            break

    return primary, subcats, final_tags


def is_women_relevant(title: str, text_blob: str, gender_markers: list[str] | None = None) -> tuple[bool, str]:
    """
    Determine if a scheme/scholarship is specifically for women/girls or clearly open/relevant to women.
    Returns (is_relevant, target_gender).
    """
    t_low = title.lower()
    blob_low = f"{title} {text_blob}".lower()
    g_low = " ".join(gender_markers or []).lower()

    women_exclusive_kws = [
        "women", "woman", "girl", "girls", "female", "mahila", "kanya", "beti",
        "matru", "matritva", "ladli", "ladki", "maiya", "nari", "vidhwa", "widow",
        "maternity", "pregnant", "lactating", "balika", "kishori", "stree",
        "didi", "sakhi", "subhadra", "lakshmi", "sukanya", "pragati scholarship",
        "single girl", "begum hazrat mahal", "working women", "anganwadi", "asha worker",
        "janani", "swadhar", "ujjawala", "one stop centre", "181", "shakti",
        "mothers", "mother", "sister", "bahu", "daughter", "shg", "self help group",
    ]
    for kw in women_exclusive_kws:
        if kw in t_low or kw in g_low:
            return True, "Women & Girls Only"

    # Check body text for explicit female-only rules
    if re.search(r"\b(only for (girl|women|female)|exclusively for (women|girls|female)|girl students only|female candidates only|for women entrepreneurs)\b", blob_low):
        return True, "Women & Girls Only"

    # Check if text explicitly mentions women/girls as key beneficiaries (e.g. Stand-Up India, major scholarships)
    if re.search(r"\b(women|girl students?|female students?|widows?|mothers?|pregnant women|girl child)\b", blob_low):
        return True, "Open to All (Includes Women)"

    return False, "Open to All (Includes Women)"
