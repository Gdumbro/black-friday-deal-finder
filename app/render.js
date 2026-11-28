// render.js — turns deal data into DOM: cards, chips, stats.
// Icons are original inline SVGs drawn for this site (no stock imagery).

import { DEALS, CHECKED_DATE, money, discountPct, savedDollars, storeUrl } from "./deals.js";

const ICONS = {
  TV: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="12" rx="2"/><path d="M8 21h8"/></svg>',
  Audio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="14" width="4" height="6" rx="1"/><rect x="18" y="14" width="4" height="6" rx="1"/></svg>',
  Laptops: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="11" rx="1"/><path d="M2 19h20"/></svg>',
  Phones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
  Tablets: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M11 17h2"/></svg>',
  Wearables: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="6"/><path d="M12 9v3l2 2M9 2h6M9 22h6"/></svg>',
  Gaming: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9h4M8 7v4M15 8h.01M18 10h.01M7 5h10a5 5 0 0 1 5 5v3a3 3 0 0 1-5.4 1.8L15 13h-6l-1.6 1.8A3 3 0 0 1 2 13v-3a5 5 0 0 1 5-5z"/></svg>',
  "Smart Home": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
  Kitchen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10h16v2a8 8 0 0 1-16 0v-2z"/><path d="M8 10V4M12 10V3M16 10V4"/></svg>',
  Vacuum: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17h9l3-6h4"/><circle cx="8" cy="19" r="2"/><circle cx="17" cy="19" r="2"/></svg>',
  Storage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="6" rx="1"/><rect x="3" y="13" width="18" height="6" rx="1"/><path d="M7 8h.01M7 16h.01"/></svg>',
};

const VERDICT_LABEL = { "new-low": "★ New low", strong: "Strong deal", routine: "Routine deal" };

function storeClass(store) {
  return "store-" + store.toLowerCase().replace(/ /g, "-");
}

export function cardHTML(deal) {
  const pct = discountPct(deal);
  const saved = savedDollars(deal);
  const note = deal.note ? `<p class="card-note">${deal.note}</p>` : "";
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="cat">${ICONS[deal.cat] || ""}${deal.cat}</span>
      <span class="store ${storeClass(deal.store)}">${deal.store}</span>
    </div>
    <h3>${deal.name}</h3>
    <div class="price-row">
      <span class="sale">${money(deal.sale)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off-badge">−${pct}%</span>
    </div>
    <div class="save">You save ${money(saved)}</div>
    <span class="verdict verdict-${deal.verdict}">${VERDICT_LABEL[deal.verdict]}</span>
    <p class="card-meta">Checked ${CHECKED_DATE} · Source: ${deal.source}</p>
    ${note}
    <a class="view-link" href="${storeUrl(deal)}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
  </article>`;
}

export function renderGrid(list, gridEl, countEl) {
  if (list.length === 0) {
    gridEl.innerHTML = `<div class="empty"><strong>No deals match.</strong><br>Try a different search or clear a filter.</div>`;
  } else {
    gridEl.innerHTML = list.map(cardHTML).join("");
  }
  const shown = list.length;
  const total = DEALS.length;
  countEl.textContent = shown === total
    ? `Showing all ${total} verified deals — sorted by biggest discount.`
    : `Showing ${shown} of ${total} deals.`;
}

export function renderChips(categories, activeCat, chipRowEl, onPick) {
  const chips = ["", ...categories];
  chipRowEl.innerHTML = chips.map((c) => {
    const label = c === "" ? "All categories" : c;
    const pressed = c === activeCat ? "true" : "false";
    return `<button type="button" class="chip" data-cat="${c}" aria-pressed="${pressed}">${label}</button>`;
  }).join("");
  chipRowEl.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => onPick(btn.dataset.cat));
  });
}

export function renderStats() {
  const totalSaved = DEALS.reduce((s, d) => s + (d.was - d.sale), 0);
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  document.getElementById("stat-deals").textContent = String(DEALS.length);
  document.getElementById("stat-newlows").textContent = String(newLows);
  document.getElementById("stat-savings").textContent = money(totalSaved);
}
