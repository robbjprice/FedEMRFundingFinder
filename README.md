# FedEMR.ai Funding Finder

A Vite/React prototype for tracking grant and funding opportunities relevant to FedEMR.ai, especially in Canada.

## What it does

- Categorizes opportunities into:
  - Academic / Government Grants
  - Commercial-Targeted Funding
  - Hybrid / Strategic Health Innovation
- Filters and searches opportunities
- Scores fit for FedEMR.ai
- Saves/bookmarks promising leads locally in app state
- Exports the filtered list to CSV
- Provides a backend roadmap for a real funding scanner

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in your terminal.

## Build for deployment

```bash
npm run build
```

## Deploy to GitHub Pages

For GitHub Pages, the simplest path is:

1. Create a new GitHub repo.
2. Upload these files.
3. Run locally first with `npm install` and `npm run dev`.
4. Add GitHub Pages deployment using either:
   - GitHub Actions, or
   - Vite GitHub Pages deployment with `gh-pages`.

## Important note about scraping

This prototype is frontend-only. A real scanner should not scrape random websites from the browser. The production version should use:

- Official APIs where available
- RSS feeds
- Official program pages
- Search APIs such as Google Programmable Search, Bing Web Search API, SerpAPI, or Exa
- Scheduled jobs using GitHub Actions, Supabase Edge Functions, Vercel Cron, or Render Cron

Recommended backend flow:

1. Run weekly funding scan.
2. Search official and approved sources.
3. Normalize results into one schema.
4. Remove duplicates.
5. Score relevance for FedEMR.ai.
6. Save results to a database or JSON file.
7. Show results in this dashboard.

## Suggested source buckets

### Academic / Government Grants

- CIHR
- NSERC
- SSHRC
- CFI
- Mitacs
- ResearchNet
- University internal grant calendars

### Commercial-Targeted Funding

- Alberta Innovates
- NRC IRAP
- SR&ED
- PrairiesCan
- ISED programs
- Provincial innovation programs
- SME and commercialization funds

### Hybrid / Strategic Health Innovation

- CAN Health Network
- Health innovation challenges
- Procurement-style pilots
- Hospital innovation offices
- Digital health adoption programs
- Global Innovation Clusters

## Next production step

Build a backend scanner that outputs this kind of object:

```json
{
  "title": "Program name",
  "funder": "Funding organization",
  "category": "Commercial-Targeted Funding",
  "subcategory": "Validation",
  "geography": "Canada",
  "deadline": "2026-09-01",
  "amount": "$100,000",
  "url": "https://example.com",
  "summary": "Short description",
  "eligibility": "Who can apply",
  "fitScore": 91,
  "sourceUrl": "https://example.com/source",
  "dateFound": "2026-05-28",
  "lastChecked": "2026-05-28"
}
```
