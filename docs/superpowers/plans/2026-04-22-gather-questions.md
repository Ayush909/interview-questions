# gather-questions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a zero-build static site that lets you browse per-company software interview questions stored in JSON files.

**Architecture:** `index.html` + `app.js` + `styles.css` are the whole app. `data/index.json` lists companies; `data/companies/<slug>.json` holds each company's rounds and questions. Vanilla JS fetches JSON at runtime — no build step, no npm. Run with `python3 -m http.server`.

**Tech Stack:** HTML5, vanilla JS (ES2020, no modules needed), CSS custom properties. No frameworks, no dependencies.

---

## File Map

| File | Responsibility |
|---|---|
| `index.html` | Shell: sidebar + main panel DOM structure |
| `app.js` | Fetch index, fetch company, render sidebar/header/rounds, search filter |
| `styles.css` | Layout, typography, chips, sidebar active state |
| `data/index.json` | `[{ slug, name, lastUpdated }]` — company registry |
| `data/companies/quince.json` | All Quince interview rounds and questions |
| `README.md` | How to run; how to add a company |

---

## Task 1: Data files

**Files:**
- Create: `data/index.json`
- Create: `data/companies/quince.json`

- [ ] **Step 1: Create `data/index.json`**

```json
[
  { "slug": "quince", "name": "Quince", "lastUpdated": "2026-04-22" }
]
```

- [ ] **Step 2: Create `data/companies/quince.json`**

```json
{
  "slug": "quince",
  "name": "Quince",
  "glassdoorUrl": "https://www.glassdoor.co.in/Overview/Working-at-Quince-EI_IE4754297.11,17.htm",
  "lastUpdated": "2026-04-22",
  "sources": [
    { "title": "Quince Interview Questions (E4754297) — Glassdoor", "url": "https://www.glassdoor.co.in/Interview/Quince-Interview-Questions-E4754297.htm" },
    { "title": "Quince SDE-3 Interview Questions — Glassdoor", "url": "https://www.glassdoor.com/Interview/Quince-Software-Development-Engineer-SDE-3-Interview-Questions-EI_IE4754297.0,6_KO7,42.htm" },
    { "title": "Quince SDE2 Backend — Glassdoor", "url": "https://www.glassdoor.com/Interview/Quince-SDE2-Backend-Interview-Questions-EI_IE4754297.0,6_KO7,19.htm" },
    { "title": "Quince SDE2 Frontend — LeetCode", "url": "https://leetcode.com/discuss/interview-experience/4803729/Quince-or-SDE2-(Frontend)-or-Interview-Experience-India-or-Offer/" },
    { "title": "Quince SDE3 Backend — LeetCode", "url": "https://leetcode.com/discuss/interview-experience/4967899/Quince-or-SDE3-(Backend)-or-Interview-Experience-India-or-Rejected/" },
    { "title": "Machine Coding: TTL system — LeetCode", "url": "https://leetcode.com/discuss/interview-question/5021906/Machine-Coding:-Quince:-Design-a-system-that-holds-elements-with-TTL-defined-in-the-system/" },
    { "title": "Quince SDE-3 Frontend (45 LPA) — Medium", "url": "https://medium.com/frontend-army/my-quince-frontend-engineer-interview-experience-45-lpa-sde-3-frontend-6f8a7c88dfdc" },
    { "title": "Quince SDE-3 — EngineBogie", "url": "https://enginebogie.com/interview/experience/quince-software-development-engineer-3/158" },
    { "title": "Quince LLD practice — MockGym", "url": "https://mockgym.com/lld/quince" },
    { "title": "Quince LLD practice — CodeZym", "url": "https://www.codezym.com/lld/quince" },
    { "title": "Quince Interviews — Nodeflair", "url": "https://nodeflair.com/companies/quince/interviews" }
  ],
  "rounds": [
    {
      "name": "Recruiter / HR Screen",
      "questions": [
        { "text": "Intro, current role, and background walkthrough", "tags": ["hr"] },
        { "text": "Compensation expectations discussion", "tags": ["hr"] },
        { "text": "Notice period and availability", "tags": ["hr"] }
      ]
    },
    {
      "name": "DSA / Problem Solving (60 min)",
      "questions": [
        { "text": "Trapping Rain Water", "role": "SDE2/SDE3", "tags": ["array", "two-pointers"] },
        { "text": "Asteroid Collision", "role": "SDE2/SDE3", "tags": ["stack", "medium"] },
        { "text": "3Sum and variants", "role": "SDE2/SDE3", "tags": ["array", "two-pointers"] },
        { "text": "Modified Binary Search", "role": "SDE2/SDE3", "tags": ["binary-search"] },
        { "text": "Search in a Sorted 2D Matrix", "role": "SDE2/SDE3", "tags": ["binary-search", "matrix"] },
        { "text": "Top K Frequent Words", "role": "SDE2/SDE3", "tags": ["heap", "hash-map"] },
        { "text": "String and dynamic programming problems (general)", "role": "SDE2/SDE3", "tags": ["strings", "dp"] }
      ]
    },
    {
      "name": "JavaScript / Machine Coding (Frontend SDE2/SDE3)",
      "questions": [
        { "text": "Implement curry / currying questions", "role": "SDE2/SDE3 Frontend", "tags": ["js", "functional"] },
        { "text": "Flatten a nested array (iterative and recursive)", "role": "SDE2/SDE3 Frontend", "tags": ["js", "array"] },
        { "text": "Explain call, bind, apply — then implement polyfills", "role": "SDE2/SDE3 Frontend", "tags": ["js", "prototypes"] },
        { "text": "Event loop output-based questions", "role": "SDE2/SDE3 Frontend", "tags": ["js", "async"] },
        { "text": "Implement Promise polyfill (Promise.all, Promise.race etc.)", "role": "SDE2/SDE3 Frontend", "tags": ["js", "async", "promises"] },
        { "text": "mapLimit — limit concurrent async calls using callbacks, with caching", "role": "SDE2/SDE3 Frontend", "tags": ["js", "async", "concurrency"] },
        { "text": "Design a search bar with keyword match highlighting, then optimize for performance (debounce, virtualization)", "role": "SDE2/SDE3 Frontend", "tags": ["js", "react", "performance"] },
        { "text": "Fetch from an API and render the data in a table using React", "role": "SDE2/SDE3 Frontend", "tags": ["react", "api"] },
        { "text": "Render millions of rows in React — approach and implementation (windowing / virtualization)", "role": "SDE2/SDE3 Frontend", "tags": ["react", "performance", "virtual-scroll"] }
      ]
    },
    {
      "name": "Frontend Bar Raiser (Performance & Internals)",
      "questions": [
        { "text": "How to improve website performance metrics overall?", "role": "SDE3 Frontend", "tags": ["performance", "web-vitals"] },
        { "text": "CLS (Cumulative Layout Shift) — causes and fixes", "role": "SDE3 Frontend", "tags": ["performance", "web-vitals"] },
        { "text": "FCP (First Contentful Paint) — how to improve", "role": "SDE3 Frontend", "tags": ["performance", "web-vitals"] },
        { "text": "LCP (Largest Contentful Paint) — how to improve", "role": "SDE3 Frontend", "tags": ["performance", "web-vitals"] }
      ]
    },
    {
      "name": "Low-Level Design (LLD)",
      "questions": [
        { "text": "Design Chess — OOP, piece movement, board representation", "role": "SDE2/SDE3", "tags": ["lld", "oop"] },
        { "text": "Design Google Docs + sharing/permissions system", "role": "SDE2/SDE3", "tags": ["lld", "oop"] },
        { "text": "Meeting Hall Scheduler", "role": "SDE2/SDE3", "tags": ["lld", "scheduling"] },
        { "text": "BookMyShow", "role": "SDE2/SDE3", "tags": ["lld", "booking"] },
        { "text": "Hotel Booking system", "role": "SDE2/SDE3", "tags": ["lld", "booking"] },
        { "text": "Flight Booking system", "role": "SDE2/SDE3", "tags": ["lld", "booking"] },
        { "text": "Coupon Management system", "role": "SDE2/SDE3", "tags": ["lld", "oop"] },
        { "text": "Snake and Ladder game", "role": "SDE2/SDE3", "tags": ["lld", "oop", "game"] },
        { "text": "Rate Limiter", "role": "SDE2/SDE3", "tags": ["lld", "distributed-systems"] },
        { "text": "Online Book Store", "role": "SDE2/SDE3", "tags": ["lld", "e-commerce"] },
        { "text": "Parking Lot", "role": "SDE2/SDE3", "tags": ["lld", "oop"] },
        { "text": "Machine coding: Design a system that holds elements with TTL (time-to-live expiry)", "role": "SDE2/SDE3", "tags": ["lld", "ttl", "cache"] }
      ]
    },
    {
      "name": "System Design / HLD",
      "questions": [
        { "text": "Design Splitwise", "role": "SDE2/SDE3", "tags": ["hld", "system-design"] },
        { "text": "Design RedBus", "role": "SDE2/SDE3", "tags": ["hld", "system-design", "booking"] },
        { "text": "MySQL index types — deep dive (B-tree, hash, full-text, covering indexes)", "role": "SDE2/SDE3 Backend", "tags": ["databases", "mysql"] },
        { "text": "API design grilling (REST principles, versioning, pagination)", "role": "SDE2/SDE3", "tags": ["api-design"] }
      ]
    },
    {
      "name": "Behavioral / Hiring Manager",
      "questions": [
        { "text": "Project deep-dive: walk through a complex system you built end-to-end", "role": "SDE2/SDE3", "tags": ["behavioral"] },
        { "text": "Ownership and trade-off stories", "role": "SDE2/SDE3", "tags": ["behavioral"] },
        { "text": "Performance / scale war story from a past role", "role": "SDE2/SDE3", "tags": ["behavioral"] },
        { "text": "Why Quince?", "role": "SDE2/SDE3", "tags": ["behavioral"] },
        { "text": "Culture fit and team collaboration questions", "role": "SDE2/SDE3", "tags": ["behavioral"] }
      ]
    }
  ],
  "notes": "Interview loop shape (reported): Recruiter → DSA (60m) → LLD → HLD/System Design → Hiring Manager\nBackend variants add multithreading + Java design patterns; 2 system design rounds common for SDE3.\nAvg loop: ~14 days | Avg difficulty: ~3.1/5 | 36% positive experience rate.\nTwo Glassdoor pages exist: E4754297 (primary, linked above) and E777705 — some reports mix both."
}
```

- [ ] **Step 3: Commit**

```bash
git add gather-questions/data/
git commit -m "feat: add Quince interview questions data"
```

---

## Task 2: HTML shell

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gather Questions</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div id="app">
    <aside id="sidebar">
      <div class="sidebar-header">Companies</div>
      <ul id="company-list"></ul>
    </aside>
    <main id="main">
      <div id="company-header" class="hidden"></div>
      <div id="search-bar" class="hidden">
        <input type="text" id="search-input" placeholder="Search questions…" autocomplete="off">
      </div>
      <div id="rounds"></div>
      <div id="notes-section" class="hidden"></div>
      <div id="empty-state">← Select a company</div>
    </main>
  </div>
  <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add gather-questions/index.html
git commit -m "feat: add HTML shell"
```

---

## Task 3: Styles

**Files:**
- Create: `styles.css`

- [ ] **Step 1: Create `styles.css`**

```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #f6f8fa;
  --panel: #ffffff;
  --border: #d0d7de;
  --accent: #0969da;
  --text: #1f2328;
  --muted: #57606a;
  --active-bg: #ddf4ff;
  --active-border: #0969da;
  --chip-role-bg: #ddf4ff;
  --chip-role-text: #0550ae;
  --chip-tag-bg: #f3f4f6;
  --chip-tag-text: #57606a;
  --notes-bg: #fffbdd;
  --notes-border: #d4a72c;
  --sidebar-w: 220px;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: var(--bg);
  color: var(--text);
  font-size: 14px;
  line-height: 1.5;
}

#app { display: flex; height: 100vh; overflow: hidden; }

/* ── Sidebar ── */
#sidebar {
  width: var(--sidebar-w);
  background: var(--panel);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  flex-shrink: 0;
}

.sidebar-header {
  padding: 16px 16px 8px;
  font-weight: 600;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: var(--muted);
  border-bottom: 1px solid var(--border);
}

#company-list { list-style: none; padding: 6px 0; }

#company-list li {
  padding: 8px 16px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  border-left: 3px solid transparent;
  transition: background 0.1s;
}

#company-list li:hover { background: var(--bg); }

#company-list li.active {
  background: var(--active-bg);
  border-left-color: var(--active-border);
}

#company-list li .co-name { font-weight: 500; }
#company-list li small { color: var(--muted); font-size: 11px; }

/* ── Main panel ── */
#main { flex: 1; overflow-y: auto; padding: 28px 36px; }

.hidden { display: none !important; }

/* Company header */
#company-header { margin-bottom: 20px; }

.header-top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}

.header-top h1 { font-size: 20px; font-weight: 600; }

.gd-link {
  font-size: 12px;
  color: var(--accent);
  text-decoration: none;
  padding: 2px 8px;
  border: 1px solid var(--border);
  border-radius: 4px;
}
.gd-link:hover { background: var(--active-bg); }

.meta { font-size: 12px; color: var(--muted); margin-bottom: 8px; }

.sources { font-size: 12px; color: var(--muted); }
.sources summary { cursor: pointer; color: var(--accent); user-select: none; }
.sources ul { margin-top: 6px; padding-left: 18px; }
.sources li { margin-bottom: 3px; }
.sources a { color: var(--accent); text-decoration: none; }
.sources a:hover { text-decoration: underline; }

/* Search */
#search-bar { margin-bottom: 24px; }

#search-input {
  width: 100%;
  max-width: 420px;
  padding: 7px 12px;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 14px;
  background: var(--panel);
  color: var(--text);
  outline: none;
}

#search-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(9, 105, 218, 0.1);
}

/* Rounds */
.round { margin-bottom: 32px; }

.round h2 {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  color: var(--muted);
  margin-bottom: 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--border);
}

.round ul { list-style: none; display: flex; flex-direction: column; gap: 6px; }

.round li {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 6px;
  padding: 9px 14px;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 6px;
}

.q-text { flex: 1; min-width: 200px; }

.chip {
  font-size: 11px;
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 12px;
  white-space: nowrap;
  flex-shrink: 0;
}
.chip.role { background: var(--chip-role-bg); color: var(--chip-role-text); }
.chip.tag  { background: var(--chip-tag-bg);  color: var(--chip-tag-text); }

/* Notes */
#notes-section {
  margin-top: 8px;
  padding: 14px 16px;
  background: var(--notes-bg);
  border: 1px solid var(--notes-border);
  border-radius: 6px;
  font-size: 13px;
  color: var(--muted);
  white-space: pre-wrap;
}

/* Empty state */
#empty-state {
  color: var(--muted);
  font-size: 15px;
  margin-top: 80px;
  text-align: center;
}
```

- [ ] **Step 2: Commit**

```bash
git add gather-questions/styles.css
git commit -m "feat: add styles"
```

---

## Task 4: App logic

**Files:**
- Create: `app.js`

- [ ] **Step 1: Create `app.js`**

```js
const BASE = 'data';
let currentData = null;
let companyIndex = [];
let selectedSlug = null;

async function init() {
  try {
    companyIndex = await fetch(`${BASE}/index.json`).then(r => r.json());
  } catch {
    document.getElementById('empty-state').textContent =
      'Failed to load data. Run: python3 -m http.server — then open http://localhost:8000';
    return;
  }
  renderSidebar();
  if (companyIndex.length > 0) {
    await selectCompany(companyIndex[0].slug);
  }
}

function renderSidebar() {
  const list = document.getElementById('company-list');
  list.innerHTML = companyIndex.map(c => `
    <li class="${selectedSlug === c.slug ? 'active' : ''}" data-slug="${c.slug}">
      <span class="co-name">${c.name}</span>
      <small>${c.lastUpdated}</small>
    </li>`).join('');
  list.querySelectorAll('li').forEach(li =>
    li.addEventListener('click', () => selectCompany(li.dataset.slug))
  );
}

async function selectCompany(slug) {
  selectedSlug = slug;
  renderSidebar();
  const data = await fetch(`${BASE}/companies/${slug}.json`).then(r => r.json());
  currentData = data;
  renderHeader(data);
  const searchBar = document.getElementById('search-bar');
  searchBar.classList.remove('hidden');
  document.getElementById('search-input').value = '';
  renderRounds(data, '');
  renderNotes(data);
  document.getElementById('empty-state').classList.add('hidden');
}

function renderHeader(data) {
  const el = document.getElementById('company-header');
  el.innerHTML = `
    <div class="header-top">
      <h1>${data.name}</h1>
      ${data.glassdoorUrl
        ? `<a class="gd-link" href="${data.glassdoorUrl}" target="_blank" rel="noreferrer">Glassdoor ↗</a>`
        : ''}
    </div>
    <div class="meta">Last updated: ${data.lastUpdated}</div>
    ${data.sources?.length ? `
      <details class="sources">
        <summary>${data.sources.length} source${data.sources.length !== 1 ? 's' : ''}</summary>
        <ul>${data.sources.map(s =>
          `<li><a href="${s.url}" target="_blank" rel="noreferrer">${s.title}</a></li>`
        ).join('')}</ul>
      </details>` : ''}`;
  el.classList.remove('hidden');
}

function renderRounds(data, query) {
  const q = query.toLowerCase().trim();
  document.getElementById('rounds').innerHTML = data.rounds.map(round => {
    const qs = q
      ? round.questions.filter(question =>
          question.text.toLowerCase().includes(q) ||
          (question.role || '').toLowerCase().includes(q) ||
          (question.tags || []).some(t => t.toLowerCase().includes(q))
        )
      : round.questions;
    if (!qs.length) return '';
    return `
      <section class="round">
        <h2>${round.name}</h2>
        <ul>${qs.map(question => `
          <li>
            <span class="q-text">${question.text}</span>
            ${question.role ? `<span class="chip role">${question.role}</span>` : ''}
            ${(question.tags || []).map(t => `<span class="chip tag">${t}</span>`).join('')}
          </li>`).join('')}
        </ul>
      </section>`;
  }).join('');
}

function renderNotes(data) {
  const el = document.getElementById('notes-section');
  if (data.notes) {
    el.textContent = data.notes;
    el.classList.remove('hidden');
  } else {
    el.classList.add('hidden');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('search-input').addEventListener('input', e => {
    if (currentData) renderRounds(currentData, e.target.value);
  });
  init();
});
```

- [ ] **Step 2: Start dev server and verify in browser**

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` and check:
- Quince appears in the left sidebar and is auto-selected
- All 7 rounds render with questions, role chips, and tag chips
- Typing "react" in search hides non-matching rounds
- Typing "lld" shows only the LLD round
- Notes block renders at the bottom
- "Glassdoor ↗" link is present in the header
- Clicking the sources summary expands the list

- [ ] **Step 3: Commit**

```bash
git add gather-questions/app.js
git commit -m "feat: add app logic — sidebar, company view, search"
```

---

## Task 5: README

**Files:**
- Create: `README.md`

- [ ] **Step 1: Create `README.md`**

```markdown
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
```

- [ ] **Step 2: Commit**

```bash
git add gather-questions/README.md
git commit -m "docs: add README — how to run and add companies"
```
