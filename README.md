# Shshkti — All-India Women Schemes & Scholarships Directory

Shshkti is a pan-India directory of government schemes, scholarships, fellowships, and financial programs for women and girls.

## Features
- **829 Verified Programs** spanning Central Government, 33 States/UTs, and institutional/corporate scholarships.
- **Discontinued & Cycle-Closed Tracking:** Automatically flags discontinued, merged, or subsumed schemes (`Discontinued`) alongside replacement/successor programs, plus `Cycle Closed` scholarship windows.
- **Minimalist Multi-Page UI:** Built with React, TypeScript, Vite, and Tailwind CSS using a restrained botanical forest & cream palette (`#142A24`, `#285747`, `#56836A`, `#A4BD78`, `#D7E58C`, `#F5F0D8`):
  - `/` — Editorial overview & search
  - `/schemes` — Multi-facet filterable directory (category, type, state/UT, level, eligibility scope, status, tags, pagination)
  - `/schemes/:id` — Dedicated scheme detail page with benefits, eligibility, interactive document readiness checklist, step-by-step application guide, Official Portal redirect, and clickable source attribution links
  - `/categories` — Category, State/UT, and Tag index
  - `/discontinued` — Archive of discontinued and merged schemes
  - `/saved` — Personal saved shortlist (`localStorage`)
- **Filtered YouTube Tutorials:** Every scheme includes one-click YouTube tutorial search links modified for *"how to apply ... online apply eligibility documents"* with YouTube search filters (`&sp=EgIQAQ%3D%3D` for relevance-sorted videos and `&sp=EgQIBRAB` for this year's walkthroughs).

## Project Structure
```text
├── run_phase1.py                # Multi-source scraping & preprocessing orchestrator
├── scrapers/
│   ├── schema.py                # Unified Pydantic schema & YouTube URL builder
│   ├── scrape_vikaspedia.py     # Vikaspedia (Govt. of India) & myScheme index
│   ├── scrape_nsp.py            # National Scholarship Portal + Guidelines/FAQ PDFs
│   ├── scrape_buddy4study.py    # Buddy4Study India women & govt scholarships
│   ├── scrape_state_and_central.py # State WCD portals, Stand-Up India, Central index
│   ├── merge_and_enrich.py      # Deduplication & official URL resolution
│   └── preprocess.py            # Discontinued & cycle-closed preprocessing
├── data/
│   ├── shshkti_schemes.json     # Final unified dataset (829 records)
│   └── dataset_report.json      # Coverage and completeness summary
└── web/                         # React + Vite + Tailwind multi-page frontend
```

## Running Locally

### 1. Frontend Web App
```bash
cd web
npm install
npm run dev
```

### 2. Re-running Data Scrapers & Preprocessing (Phase 1)
```bash
pip install requests beautifulsoup4 lxml pypdf pydantic
python run_phase1.py
```
