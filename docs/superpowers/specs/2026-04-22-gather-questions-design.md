# gather-questions — design

Date: 2026-04-22

## Purpose

A zero-build, static local site for browsing software-interview questions collected per company (starting with Quince). Data lives in JSON files checked into the repo; the page reads them at runtime. Adding a new company is "drop a JSON file in `data/companies/`, add an entry to `data/index.json`, refresh."

This is a collection/browsing tool. Not a product. It may later feed the interview-prep app, but that is out of scope here.

## File layout

```
gather-questions/
  index.html
  app.js
  styles.css
  data/
    index.json                # [{ slug, name, lastUpdated }]
    companies/
      quince.json
  README.md
  docs/superpowers/specs/2026-04-22-gather-questions-design.md
```

## Company JSON schema

```json
{
  "slug": "quince",
  "name": "Quince",
  "glassdoorUrl": "https://www.glassdoor.co.in/Overview/Working-at-Quince-EI_IE4754297.11,17.htm",
  "lastUpdated": "2026-04-22",
  "sources": [
    { "title": "Glassdoor — Quince Interview Questions", "url": "..." }
  ],
  "rounds": [
    {
      "name": "DSA / Problem Solving",
      "questions": [
        { "text": "Trapping Rain Water", "role": "SDE2", "tags": ["array"] }
      ]
    }
  ],
  "notes": "optional freeform text shown at bottom"
}
```

Field rules:
- `slug` — kebab-case, unique, matches filename.
- `role` and `tags` are optional on any question.
- `rounds[].name` is freeform; UI renders them in order.
- `sources` is optional but recommended.

## Index JSON schema

```json
[
  { "slug": "quince", "name": "Quince", "lastUpdated": "2026-04-22" }
]
```

Kept explicit (rather than directory-scanned) because the browser can't list directories over `fetch()`.

## UI

Single page, three regions:

1. **Header** — app title; when a company is selected, show its name, Glassdoor link, `lastUpdated`, and sources.
2. **Left rail** — company list from `data/index.json`. Click selects.
3. **Main panel** — for the selected company:
   - Search box at top; substring-filters questions on `text`, `role`, or any tag. Hides rounds that become empty.
   - One section per round with its questions. Each question line: text, then small role/tag chips.
   - If `notes` is present, render at bottom as a plain-text block.

No routing, no state persistence. Selection lives in memory; reload resets to the first company.

## Running

`python3 -m http.server` (or any static server) from the project root, open `http://localhost:8000`. `file://` won't work because `fetch()` blocks local file reads. README documents this.

## Out of scope

- Build tooling, npm, frameworks.
- Editing questions in-browser (JSON files are the source of truth; edit them in a text editor).
- Multi-company search (search is per-selected-company).
- Deep-link URLs for a specific company.
- Backend / sync.

## Adding a company

1. Create `data/companies/<slug>.json` following the schema.
2. Append `{ slug, name, lastUpdated }` to `data/index.json`.
3. Refresh the page.
