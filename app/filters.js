// filters.js — search, filter and sort logic for DealHound.
// Pure functions (no DOM) so the logic can be unit-tested in Node.

export function stateFromHash(hash) {
  const state = { q: "", cat: "", store: "", disc: 0, verdict: "", sort: "discount", view: "" };
  if (!hash) return state;
  const params = new URLSearchParams(hash.startsWith("#") ? hash.slice(1) : hash);
  if (params.get("q")) state.q = params.get("q");
  if (params.get("cat")) state.cat = params.get("cat");
  if (params.get("store")) state.store = params.get("store");
  if (params.get("disc")) state.disc = Number(params.get("disc")) || 0;
  if (params.get("verdict")) state.verdict = params.get("verdict");
  if (params.get("sort")) state.sort = params.get("sort");
  if (params.get("view")) state.view = params.get("view");
  return state;
}

export function stateToHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat) params.set("cat", state.cat);
  if (state.store) params.set("store", state.store);
  if (state.disc) params.set("disc", String(state.disc));
  if (state.verdict) params.set("verdict", state.verdict);
  if (state.sort && state.sort !== "discount") params.set("sort", state.sort);
  if (state.view) params.set("view", state.view);
  const s = params.toString();
  return s ? "#" + s : "";
}

export function discountOf(deal) {
  return Math.round(((deal.was - deal.sale) / deal.was) * 100);
}

export function filterDeals(deals, state) {
  const q = state.q.trim().toLowerCase();
  return deals.filter((d) => {
    if (q) {
      const hay = (d.name + " " + d.store + " " + d.cat).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (state.cat && d.cat !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.disc && discountOf(d) < state.disc) return false;
    if (state.verdict === "new-low" && d.verdict !== "new-low") return false;
    if (state.verdict === "strong" && d.verdict === "routine") return false;
    return true;
  });
}

const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2 };

export function sortDeals(deals, sort) {
  const list = deals.slice();
  if (sort === "savings") {
    list.sort((a, b) => (b.was - b.sale) - (a.was - a.sale));
  } else if (sort === "price-asc") {
    list.sort((a, b) => a.sale - b.sale);
  } else if (sort === "price-desc") {
    list.sort((a, b) => b.sale - a.sale);
  } else if (sort === "newlow") {
    list.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountOf(b) - discountOf(a));
  } else {
    list.sort((a, b) => discountOf(b) - discountOf(a) || (b.was - b.sale) - (a.was - a.sale));
  }
  return list;
}
