// app.js — DealHound boot: reads filter state from the URL hash, wires the
// controls, and renders the grid, stats and Price Wars comparison.

import { DEALS, CATEGORIES } from "./deals.js";
import { stateFromHash, stateToHash, filterDeals, sortDeals } from "./filters.js";
import { renderGrid, renderChips, renderStats } from "./render.js";
import { compareGroups, renderCompare } from "./compare.js";

const gridEl = document.getElementById("deal-grid");
const countEl = document.getElementById("result-count");
const searchEl = document.getElementById("search");
const storeEl = document.getElementById("store-filter");
const discountEl = document.getElementById("discount-filter");
const verdictEl = document.getElementById("verdict-filter");
const sortEl = document.getElementById("sort");
const chipRowEl = document.getElementById("cat-chips");

let state = stateFromHash(window.location.hash);

function syncControls() {
  searchEl.value = state.q;
  storeEl.value = state.store;
  discountEl.value = state.disc ? String(state.disc) : "";
  verdictEl.value = state.verdict;
  sortEl.value = state.sort;
}

function render() {
  const filtered = sortDeals(filterDeals(DEALS, state), state.sort);
  renderGrid(filtered, gridEl, countEl);
  renderChips(CATEGORIES, state.cat, chipRowEl, (cat) => {
    state.cat = cat;
    state.view = "";
    applyState();
  });
}

function applyState() {
  history.replaceState(null, "", stateToHash(state) || window.location.pathname);
  syncControls();
  render();
}

searchEl.addEventListener("input", () => { state.q = searchEl.value; state.view = ""; applyState(); });
storeEl.addEventListener("change", () => { state.store = storeEl.value; state.view = ""; applyState(); });
discountEl.addEventListener("change", () => { state.disc = Number(discountEl.value) || 0; state.view = ""; applyState(); });
verdictEl.addEventListener("change", () => { state.verdict = verdictEl.value; state.view = ""; applyState(); });
sortEl.addEventListener("change", () => { state.sort = sortEl.value; state.view = ""; applyState(); });

syncControls();
renderStats();
render();
renderCompare(compareGroups(), document.getElementById("compare-rows"));

if (state.view === "compare") {
  document.getElementById("compare").scrollIntoView();
}
