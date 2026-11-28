# DealHound — Black Friday 2026 Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Gdumbro/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Gdumbro/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for Black Friday + Cyber Monday 2026, built for the make.fun
bounty `black-friday-deal-finder-01` (Build the best real Black Friday deal finder).
Referral: zdpccb6x

## What it is

DealHound lists **52 real Black Friday deals** from Amazon, Best Buy, Target and
Walmart. Every price was checked on **28 Nov 2026** in a live deal roundup that
names the store (see `RESEARCH.md` for the full source table). Every deal carries
an honest verdict — **new low**, **strong**, or **routine** — and the discount
shown always equals (was − sale) ÷ was.

Features:

- Live search across product, store and category
- Filters: 11 categories, 4 stores, discount bands, verdict
- Sorting: biggest discount %, biggest $ savings, price, new lows first
- **Price Wars**: 6 products sold at 2+ stores, lined up with the winner marked
- Every card shows product, store, sale price, regular price, % off, $ saved,
  verdict, checked date, source, and a link to the store's own search for that
  exact product
- Works offline — no network requests, no frameworks, no webfonts

## Run it

```sh
python3 -m http.server 8123
# open http://localhost:8123/app/index.html
```

Filter state lives in the URL hash, e.g.
`app/index.html#cat=TV&sort=discount` or `app/index.html#view=compare`.

## Structure

```
main.ts        — hand-in program: copies app/ + screenshots/ to /output and
                 writes dossier.json with the vendored make.fun library
app/
  index.html   — page structure, controls, sections
  styles.css   — all styling (vanilla CSS, system fonts only)
  deals.js     — the 52-deal database + store links + price math
  filters.js   — search / filter / sort (pure functions)
  render.js    — deal cards, chips, stats (original inline SVG icons)
  compare.js   — Price Wars grouping + winner logic
  app.js       — boot: hash state, events, rendering
screenshots/   — 4 real renders (cover, TV filter active, mobile, Price Wars)
vendor/
  makefun-frontend.ts — the kit's dossier library, unchanged
dossier.json   — the dossier main.ts writes (screenshots + load + source)
```

## Tests run

- Node logic tests (18 checks): deal integrity, search, all filters, all sorts,
  hash parsing, compare groups — all passed.
- Browser interaction tests (8 checks): typing a search, clicking a category
  chip, changing sort/store/discount/verdict, store-link domains, zero
  console/page errors — all passed.
- Screenshots verified by eye: cover dense and legible at 1280×800, filter
  state visible, mobile layout stacks cleanly, Price Wars renders with winners
  highlighted. All four images are ≤256 KiB, within the gate limits.

## Honesty notes

- “New low” is claimed only when a source explicitly calls a price an all-time
  low. Small cuts on hot items (Switch 2 bundle 9%, MacBook Neo 7–14%) are
  labelled routine, not hyped.
- Two “was” prices carry a note on the card: the Hisense 98″ QD5 was-price is
  the launch MSRP, and the TCL 55″ QM8CG was-price is derived from the
  reported 70% saving.
- Prices change fast on Black Friday — each card links to the store's own
  search so the buyer can confirm before buying.
