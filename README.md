# Aperture POS — PLG Merchant Dashboard

A best-in-class, **product-led-growth (PLG)** web dashboard for a modern
Point-of-Sale system. It pairs the analytics a merchant needs to run their
business with the activation, adoption, and expansion surfaces that drive
product-led growth — all in one cohesive, themeable interface.

![Overview](docs/overview.png)

---

## Why this is "PLG-led"

Most POS dashboards stop at reporting. Aperture treats the dashboard itself as
the growth engine. Every screen is built to move a merchant along the value
path — from first sale, to habitual use, to expansion — without a sales call.

| PLG surface | Where | What it does |
|---|---|---|
| **Onboarding checklist** | Overview rail, Growth | Interactive setup guide with live progress; check steps off and watch activation climb. |
| **Activation score** | Overview, Growth | A single health number (arc gauge) with month-over-month movement and percentile benchmarking. |
| **Adoption funnel** | Growth | Product-qualified progression (signup → first sale → catalog → team → loyalty) with drop-off. |
| **Plan-usage meters** | Overview rail, Billing | Real usage signals (transactions, seats, locations) that turn amber near the cap. |
| **Contextual upgrade nudge** | Overview, Growth | Self-serve expansion anchored to the actual usage signal, not a generic banner. |
| **Feature discovery** | Overview, Growth | Dismissible "did you know" cards, each with an outcome metric and one-click CTA. |
| **Revenue movement** | Growth | New / expansion / churned revenue — the expansion narrative for the merchant. |

## Core POS analytics

- **Overview** — gross & net sales, orders, AOV, refunds with trend sparklines and range switching (7/30/90d)
- **Sales** — revenue trend, sales-by-hour, revenue-by-category, per-location performance
- **Products** — catalog with inventory health, low-stock alerts, and category mix
- **Customers** — new vs. returning mix, lifetime value, top customers & loyalty tiers
- **Transactions** — filterable, searchable transaction ledger
- **Plan & billing** — current plan, usage, and a self-serve plan comparison

## Design & data-visualization

- **Light & dark themes**, selected (not auto-flipped), with no flash on load. Every
  color is a semantic CSS custom property, so themes swap in one place.
- Charts follow a **validated categorical palette** (colorblind-safe: worst
  adjacent CVD ΔE 47 in light, 41 in dark). Identity never rests on color alone —
  legends and direct labels are always present.
- Interactive by default: crosshair + themed tooltips on every chart, one axis per
  chart, recessive grid/axes, 2px surface gaps between marks.
- Fully **responsive** with a collapsible mobile drawer, and **keyboard-accessible**
  (focus-visible rings, ARIA roles on tabs, meters, and menus).

## Tech stack

- **React 18** + **TypeScript** (strict)
- **Vite 5** for dev/build (vendor-split bundles)
- **Tailwind CSS 3** with semantic design tokens
- **Recharts** for charts, **lucide-react** for icons, **React Router 6** for routing

No backend required — all figures come from a single seeded, deterministic
dataset in [`src/data/store.ts`](src/data/store.ts). Swapping that module for a
live API client is the only change needed to make the dashboard real.

## Getting started

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
```

Other scripts:

```bash
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build at http://localhost:4173
npm run lint      # TypeScript project type-check
```

## Project structure

```
src/
├── main.tsx                 # entry
├── App.tsx                  # router + theme provider
├── index.css                # design tokens (light/dark) + base styles
├── context/ThemeContext.tsx # theme state + resolved chart tokens
├── lib/format.ts            # currency / number / delta formatting
├── data/store.ts            # seeded demo dataset (POS + PLG)
├── components/
│   ├── layout/              # app shell, sidebar, topbar, notifications
│   ├── ui/                  # Card, Button, Badge, StatTile, Sparkline, …
│   ├── charts/              # Recharts wrappers + shared tooltip
│   └── plg/                 # activation, onboarding, funnel, usage, upgrade
└── pages/                   # Overview, Sales, Products, Customers, …
```

## Accessibility & quality

- Type-checks clean under TypeScript strict mode (`noUnusedLocals`, `noUnusedParameters`).
- Verified rendering across all six pages in both light and dark themes with zero
  console errors.
- Colorblind-safe palettes verified programmatically, not by eye.
