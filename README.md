# gather-questions

Browse software interview questions by company. Zero build step — edit JSON, refresh browser.

## Running

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. (`file://` won't work — `fetch()` blocks local reads.)

## Adding a company

1. Create `data/companies/<slug>.json` (copy `quince.json` as a template, update fields).
2. Add an entry to `data/index.json`:
   ```json
   { "slug": "<slug>", "name": "Company Name", "lastUpdated": "YYYY-MM-DD" }
   ```
3. Refresh the browser.

## JSON schema

```json
{
  "slug": "company-slug",
  "name": "Company Name",
  "glassdoorUrl": "https://...",
  "lastUpdated": "YYYY-MM-DD",
  "sources": [{ "title": "...", "url": "..." }],
  "rounds": [
    {
      "name": "Round Name",
      "questions": [
        { "text": "Question text", "role": "SDE2", "tags": ["tag1", "tag2"] }
      ]
    }
  ],
  "notes": "Optional freeform text shown at the bottom."
}
```

`role` and `tags` are optional on any question.
