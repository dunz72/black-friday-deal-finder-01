// Bargain Beacon — views: how a deal is drawn, as a list card and as a
// detail page. No data lives here; every number comes from data.js, so a
// card can never show a price the data does not hold.

import { VERDICTS, discountPct, money, savedUsd } from './data.js';

/** Escape text for HTML so a title or note can never break the markup. */
export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** The verdict badge: label + class the stylesheet colours. */
function verdictBadge(d) {
  return `<span class="verdict verdict-${d.verdict}">${esc(VERDICTS[d.verdict])}</span>`;
}

/** One deal as a card in the list. */
export function dealCard(d) {
  const pct = discountPct(d);
  return `
<article class="card" data-id="${esc(d.id)}">
  <a class="card-link" href="#/deal/${esc(d.id)}" aria-label="${esc(d.title)} — ${esc(d.store)}">
    <div class="card-top">
      <span class="store">${esc(d.store)}</span>
      <span class="cat">${esc(d.category)}</span>
    </div>
    <h3 class="card-title">${esc(d.title)}</h3>
    <div class="card-prices">
      <span class="sale">${money(d.sale)}</span>
      <span class="usual">${money(d.usual)}</span>
      <span class="off">−${pct}%</span>
    </div>
    <div class="card-meta">
      <span class="saved">Save ${money(savedUsd(d))}</span>
      ${verdictBadge(d)}
    </div>
  </a>
  <a class="card-store-link" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
</article>`;
}

/** The list of cards, or an empty-state when a filter matches nothing. */
export function dealsList(list) {
  if (list.length === 0) {
    return `<div class="empty">
      <p><strong>No deals match that search.</strong></p>
      <p>Try a different word, or clear a filter — the deals are still here.</p>
    </div>`;
  }
  return `<div class="grid">${list.map(dealCard).join('')}</div>`;
}

/** One deal, full detail. `all` is the whole deal list (for the cross-store note). */
export function dealDetail(d, all) {
  const pct = discountPct(d);
  const same = all.filter(
    (x) => x.id !== d.id && x.title.toLowerCase() === d.title.toLowerCase(),
  );
  const compare = same.length
    ? `<section class="detail-compare">
        <h2>Same product, other store</h2>
        <ul>${same
          .map(
            (x) =>
              `<li><a href="#/deal/${esc(x.id)}">${esc(x.store)} — ${money(x.sale)} (was ${money(x.usual)}, −${discountPct(x)}%)</a></li>`,
          )
          .join('')}</ul>
      </section>`
    : '';
  const alsoAt = d.alsoAt ? `<p class="also-at">${esc(d.alsoAt)}</p>` : '';
  return `
<article class="detail">
  <p class="detail-crumb"><a href="#/">← All deals</a></p>
  <div class="detail-top">
    <span class="store">${esc(d.store)}</span>
    <span class="cat">${esc(d.category)}</span>
    ${verdictBadge(d)}
  </div>
  <h2 class="detail-title">${esc(d.title)}</h2>
  <div class="detail-prices">
    <span class="sale big">${money(d.sale)}</span>
    <span class="usual big">${money(d.usual)}</span>
    <span class="off big">−${pct}%</span>
  </div>
  <p class="detail-saved">You save ${money(savedUsd(d))} off the usual price.</p>
  <section class="detail-verdict">
    <h2>Is it really a deal?</h2>
    <p><strong>${esc(VERDICTS[d.verdict])}.</strong> ${esc(d.verdictNote)}</p>
    ${alsoAt}
  </section>
  ${compare}
  <section class="detail-source">
    <h2>Where this was checked</h2>
    <p>Price checked <strong>${esc(d.checked)}</strong>.</p>
    <p>Source: ${esc(d.source)}.</p>
    <p>Prices move — the store page is the final word at checkout.</p>
  </section>
  <a class="store-btn" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
</article>`;
}

/** The toolbar: search box, category/store/discount filters, sort. */
export function toolbar(state) {
  const opt = (list, current, allLabel) =>
    `<option value="">${allLabel}</option>` +
    list.map((v) => `<option value="${esc(v)}"${v === current ? ' selected' : ''}>${esc(v)}</option>`).join('');
  return `
<div class="toolbar">
  <label class="search-label">Search
    <input id="q" type="search" placeholder="Try “AirPods”, “TV”, “Dyson”…" value="${esc(state.q)}" autocomplete="off" />
  </label>
  <label>Category
    <select id="f-category">${opt(state.categories, state.category, 'All categories')}</select>
  </label>
  <label>Store
    <select id="f-store">${opt(state.stores, state.store, 'All stores')}</select>
  </label>
  <label>Discount
    <select id="f-discount">
      <option value="">Any discount</option>
      <option value="25"${state.discount === '25' ? ' selected' : ''}>25% off or more</option>
      <option value="40"${state.discount === '40' ? ' selected' : ''}>40% off or more</option>
      <option value="50"${state.discount === '50' ? ' selected' : ''}>50% off or more</option>
    </select>
  </label>
  <label>Sort
    <select id="f-sort">
      <option value="best"${state.sort === 'best' ? ' selected' : ''}>Best deal first</option>
      <option value="pct"${state.sort === 'pct' ? ' selected' : ''}>Biggest discount %</option>
      <option value="saved"${state.sort === 'saved' ? ' selected' : ''}>Biggest $ saving</option>
      <option value="low"${state.sort === 'low' ? ' selected' : ''}>Lowest price</option>
    </select>
  </label>
</div>`;
}
