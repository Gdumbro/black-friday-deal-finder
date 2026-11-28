// compare.js — Price Wars: the same product at two or more stores, lined up.
// Groups deals by exact product name; a group qualifies when it spans 2+ stores.
// The winner is the lowest sale price (ties share the win).

import { DEALS, money } from "./deals.js";

export function compareGroups() {
  const byName = new Map();
  for (const deal of DEALS) {
    if (!byName.has(deal.name)) byName.set(deal.name, []);
    byName.get(deal.name).push(deal);
  }
  const groups = [];
  for (const [name, deals] of byName) {
    const stores = new Set(deals.map((d) => d.store));
    if (stores.size < 2) continue;
    const best = Math.min(...deals.map((d) => d.sale));
    const sorted = deals.slice().sort((a, b) => a.sale - b.sale);
    groups.push({ name, deals: sorted, best });
  }
  // Biggest price spread first — the most useful comparisons on top.
  groups.sort((a, b) => {
    const spreadA = a.deals[a.deals.length - 1].sale - a.best;
    const spreadB = b.deals[b.deals.length - 1].sale - b.best;
    return spreadB - spreadA;
  });
  return groups;
}

export function renderCompare(groups, el) {
  el.innerHTML = groups.map((g) => {
    const cells = g.deals.map((d) => {
      const isWinner = d.sale === g.best;
      const diff = isWinner ? "★ Best price" : "+" + money(d.sale - g.best) + " more";
      return `<div class="compare-cell${isWinner ? " winner" : ""}">
        <span class="c-store">${d.store}</span>
        <span class="c-price">${money(d.sale)}</span>
        <span class="c-was">was ${money(d.was)}</span>
        <span class="c-diff">${diff}</span>
      </div>`;
    }).join("");
    return `<div class="compare-row"><h3>${g.name}</h3><div class="compare-prices">${cells}</div></div>`;
  }).join("");
}
