const BASE = 'data';
let currentData = null;
let companyIndex = [];
let selectedSlug = null;

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

async function init() {
  try {
    const r = await fetch(`${BASE}/index.json`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    companyIndex = await r.json();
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
    <li class="${selectedSlug === c.slug ? 'active' : ''}" data-slug="${esc(c.slug)}">
      <span class="co-name">${esc(c.name)}</span>
      <small>${esc(c.lastUpdated)}</small>
    </li>`).join('');
  list.querySelectorAll('li').forEach(li =>
    li.addEventListener('click', () => selectCompany(li.dataset.slug))
  );
}

async function selectCompany(slug) {
  selectedSlug = slug;
  renderSidebar();
  closeSidebar();
  let data;
  try {
    const r = await fetch(`${BASE}/companies/${slug}.json`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    data = await r.json();
  } catch (err) {
    document.getElementById('rounds').innerHTML =
      `<p style="color:var(--muted);padding:16px">Could not load ${esc(slug)}.json — ${esc(err.message)}</p>`;
    return;
  }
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
      <h1>${esc(data.name)}</h1>
      ${data.glassdoorUrl
        ? `<a class="gd-link" href="${esc(data.glassdoorUrl)}" target="_blank" rel="noreferrer">Glassdoor ↗</a>`
        : ''}
    </div>
    <div class="meta">Last updated: ${esc(data.lastUpdated)}</div>
    ${data.sources?.length ? `
      <details class="sources">
        <summary>${data.sources.length} source${data.sources.length !== 1 ? 's' : ''}</summary>
        <ul>${data.sources.map(s =>
          `<li><a href="${esc(s.url)}" target="_blank" rel="noreferrer">${esc(s.title)}</a></li>`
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
        <h2>${esc(round.name)}</h2>
        <ul>${qs.map(question => `
          <li>
            <span class="q-text">${esc(question.text)}</span>
            ${question.role ? `<span class="chip role">${esc(question.role)}</span>` : ''}
            ${(question.tags || []).map(t => `<span class="chip tag">${esc(t)}</span>`).join('')}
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

function isMobile() {
  return window.matchMedia('(max-width: 720px)').matches;
}

function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-backdrop').classList.remove('hidden');
  document.getElementById('sidebar-toggle').setAttribute('aria-expanded', 'true');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-backdrop').classList.add('hidden');
  document.getElementById('sidebar-toggle').setAttribute('aria-expanded', 'false');
}

function toggleSidebar() {
  if (document.getElementById('sidebar').classList.contains('open')) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('search-input').addEventListener('input', e => {
    if (currentData) renderRounds(currentData, e.target.value);
  });
  document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);
  document.getElementById('sidebar-backdrop').addEventListener('click', closeSidebar);
  window.addEventListener('resize', () => {
    if (!isMobile()) closeSidebar();
  });
  init();
});
