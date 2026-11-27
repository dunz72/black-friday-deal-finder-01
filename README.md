[![Bargain Beacon — Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/dunz72/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/dunz72/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Bargain Beacon — Real Black Friday Deals, Checked Today

A Black Friday deal finder with **30 real deals** from Walmart, Best Buy, Amazon and Target — every price checked on 27 November 2026, every discount computed from the sale price and the usual price, and an honest verdict on each one.

## What it does

- **Search** by product name (try “AirPods”, “TV”, “Dyson”). The search is deep-linkable: `#/?q=airpods`.
- **Filter** by category (Audio, TVs, Laptops, Gaming, Smart home, Home, Kitchen, Beauty, Toys, Wearables, Phones), by store, and by discount (25%+, 40%+, 50%+).
- **Sort** by best deal first, biggest discount %, biggest dollar saving, or lowest price.
- **Deal detail pages** (`#/deal/<id>`) with the full price, the dollars saved, an honest “is it really a deal?” verdict with its evidence, where the price was checked and when — plus a cross-store comparison when the same product is listed at another store (AirPods Pro 3: Walmart $149 vs Target $149.99).
- **Phone layout** — a single-column responsive view under 640px.

## Honest verdicts

- **New low** — the lowest price yet found for that product (AirPods Pro 3 at $149, the LG 83" C5 OLED, the TCL 65" Fire TV, the HP OmniBook 5 OLED).
- **Strong price** — a genuinely good cut on a real product.
- **Routine sale** — a real cut, but the sort of discount this item gets most sale events (the MacBook Air M5 is only 19% off, and the same model was $989 at Amazon).

## How the prices were checked

Every price was read on 27 November 2026 from the store itself or from a deals source that verified the price live on the store's product page. Sources are named on each deal's detail page: SVR Deals (verified live on Walmart product pages), the Best Buy Black Friday release via Benzinga/TradingView, Popular Science's Amazon roundup, TechResearchOnline, and the Target roundup via TradingView/Benzinga. The AirPods Pro 3 Walmart link is the verified product page; other store links go to the store's own search for the exact product name, so the link always opens the product at that store. Prices move during Black Friday — the store page is the final word at checkout.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Build the hand-in (Node 22, standard library only):

```sh
MAKEFUN_OUTPUT_DIR=/path/to/out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from the vendored make.fun frontend library (`vendor/makefun-frontend.ts`).

## Files

- `app/index.html` — page shell
- `app/style.css` — original dark shopfront design, responsive
- `app/main.js` — routing, search/filter/sort state
- `app/views.js` — deal cards and the detail view
- `app/data.js` — the 30 checked deals, with sources and verdicts
- `main.ts` — build script (copies app/ + screenshots/, writes dossier.json)
- `serve.ts` — tiny local dev server
- `shots.json` — the 4 screenshots (desktop list, deal detail, phone list, search view)
- `vendor/makefun-frontend.ts` — make.fun's frontend dossier library, unchanged

Bargain Beacon is an independent deal finder. It is not affiliated with Walmart, Best Buy, Amazon or Target; store names are used only to say where a deal was found.
