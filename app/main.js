// Bargain Beacon — main: routes (#/ list, #/deal/<id> detail), the search
// and filter state, and the sorting. All data comes from data.js; all
// markup from views.js.

import { CATEGORIES, CHECKED_AT, STORES, deals, discountPct, savedUsd } from './data.js';
import { dealDetail, dealsList, toolbar } from './views.js';

const app = document.getElementById('app');
const countEl = document.getElementById('count');

const state = {
  q: '',
  category: '',
  store: '',
  discount: '',
  sort: 'best',
  categories: CATEGORIES,
  stores: STORES,
};

/** Filter by the search text, category, store and discount floor. */
function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = deals.filter((d) => {
    if (q && !d.title.toLowerCase().includes(q)) return false;
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.discount && discountPct(d) < Number(state.discount)) return false;
    return true;
  });
  const by = {
    best: (a, b) =>
      discountPct(b) - discountPct(a) || savedUsd(b) - savedUsd(a) || a.sale - b.sale,
    pct: (a, b) => discountPct(b) - discountPct(a) || savedUsd(b) - savedUsd(a),
    saved: (a, b) => savedUsd(b) - savedUsd(a) || discountPct(b) - discountPct(a),
    low: (a, b) => a.sale - b.sale || discountPct(b) - discountPct(a),
  };
  list = [...list].sort(by[state.sort] || by.best);
  return list;
}

/** Render the list page: toolbar + count + cards. */
function renderList() {
  const list = filtered();
  countEl.textContent =
    list.length === deals.length
      ? `${deals.length} deals, all checked ${CHECKED_AT}`
      : `${list.length} of ${deals.length} deals`;
  app.innerHTML = toolbar(state) + dealsList(list);
  bindToolbar();
  window.__shotReady = true;
}

/** Render one deal's detail page, or the list when the id is unknown. */
function renderDetail(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) {
    location.hash = '#/';
    return;
  }
  countEl.textContent = `${d.store} · ${d.category} · checked ${d.checked}`;
  app.innerHTML = dealDetail(d, deals);
  window.__shotReady = true;
}

/** Wire the toolbar controls to the state and re-render on change. */
function bindToolbar() {
  const q = document.getElementById('q');
  const category = document.getElementById('f-category');
  const store = document.getElementById('f-store');
  const discount = document.getElementById('f-discount');
  const sort = document.getElementById('f-sort');
  if (q) {
    q.addEventListener('input', () => {
      state.q = q.value;
      renderList();
      const next = document.getElementById('q');
      if (next) {
        next.focus();
        next.setSelectionRange(next.value.length, next.value.length);
      }
    });
  }
  if (category) category.addEventListener('change', () => { state.category = category.value; renderList(); });
  if (store) store.addEventListener('change', () => { state.store = store.value; renderList(); });
  if (discount) discount.addEventListener('change', () => { state.discount = discount.value; renderList(); });
  if (sort) sort.addEventListener('change', () => { state.sort = sort.value; renderList(); });
}

/** Route on the hash: #/ is the list, #/deal/<id> is one deal.
    The list also reads a ?q= search from the hash, so a search is
    deep-linkable (e.g. #/?q=airpods). */
function route() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const m = hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (m) {
    renderDetail(m[1]);
  } else {
    const query = hash.split('?')[1] || '';
    const params = new URLSearchParams(query);
    const q = params.get('q');
    if (q !== null) state.q = q;
    renderList();
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
window.__shotReady = false;
route();
