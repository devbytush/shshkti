# Shshkti – Women Empowerment Portal

React + Vite + React Router + Framer Motion + Lucide React. Content taken from
*Women Empowerment in India: NGO Financial Access Guide 2026–27* (verified 11 Dec 2026).

## Run locally
```bash
npm install --prefix web
npm start
```
`npm start` opens the site in your default browser at http://localhost:3000.

## Build
```bash
npm run build
```

## Refresh scraped scheme data
```bash
python -m pip install -r requirements.txt
python run_phase1.py
```
The scraper pipeline updates `data/shshkti_schemes.json` and exports the site data to `web/public/scrapedSchemes.json`.

## Structure
- `src/data.js` — schemes, scholarships, life stages (edit content here)
- `src/components/` — Navbar, Footer, LifeTree, cards, FloatingHelp
- `src/pages/` — Home, Schemes, SchemeDetails, Education, Rights, Finance, Entrepreneurship, Health, About

> Deadlines/amounts change. Always confirm on the official portal linked on each card.
