# Lahza Web — لحظة

Bilingual (Arabic/English) web client for **Lahza**, the multi-clinic appointments platform. The app is built as a statically rendered Next.js 16 application with first-class RTL support, a theme system driven by design tokens, and a development proxy to the Lahza Go API.

This repository currently contains the localized app shell, landing surface, theming, and UI foundation that the clinic workflows build on.

## At a glance

| | |
|---|---|
| **Locales** | 2 — Arabic (`/ar`, RTL) and English (`/en`, LTR), statically pre-rendered |
| **Routes** | 1 localized entry route (`/{locale}`) with root layout, not-found, and locale routing |
| **UI strings** | 10 translated strings per locale with a language switcher |
| **Theme** | Light, dark, and system with a pre-paint bootstrap (no flash of wrong theme) |
| **API proxy** | `/api/*` → Lahza Go API (default `http://localhost:8080`) |
| **Checks** | `make ci`: format check → typecheck → lint → tests → production build |

## Features

- **Bilingual routing** — `[locale]` is the root layout; `/ar` and `/en` are statically rendered, with lowercase/uppercase handling through `next-intl` and `next/root-params`. The document sets `lang` and `dir` for each locale.
- **Arabic-first typography** — Cairo for Arabic alongside Geist and Geist Mono for Latin text and code.
- **Token-based theming** — all color schemes live in `src/styles/tokens.css`. A small inline bootstrap script applies the stored light/dark/system preference before first paint.
- **Locale switcher and theme toggle** — accessible controls in the page header; preferences persist across visits.
- **Localized landing surface** — hero card with title, tagline, and call to action loaded from `messages/en.json` and `messages/ar.json`.
- **Go API integration** — Next.js rewrites forward `/api/*` to the Lahza backend in development; set `API_PROXY_TARGET` to point elsewhere.
- **CI-ready toolchain** — Prettier, ESLint, TypeScript strict checking, Vitest with Testing Library and happy-dom, and a production build, run in order by `make ci`.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 App Router, React 19, TypeScript |
| Internationalization | next-intl 4 |
| Styling | Tailwind CSS 4, shadcn/ui-style components, Radix UI primitives |
| Fonts | Geist, Geist Mono, Cairo via `next/font` |
| Testing | Vitest, Testing Library, happy-dom |
| Package manager | pnpm 12 |

## Quick start

```bash
make install     # pnpm install --frozen-lockfile
make dev         # http://localhost:3000 (redirects to /en)
```

Other Make targets:

| Command | Purpose |
|---|---|
| `make build` / `make start` | Production build / serve it |
| `make lint`, `make fmt-check`, `make typecheck` | Static checks |
| `make test`, `make test-watch` | Unit tests |
| `make ci` | All checks in CI order |

Environment variables:

| Variable | Default | Purpose |
|---|---|---|
| `API_PROXY_TARGET` | `http://localhost:8080` | Destination for `/api/*` rewrites — point at the Lahza Go API |

## Project layout

```
messages/                  # en.json, ar.json translations
src/
├── app/[locale]/          # Root locale layout and landing page
├── components/            # Locale switcher, theme toggle, UI primitives
├── i18n/                  # Routing, navigation, request config
├── lib/                   # Theme helper (no-FOUC script), utils
├── styles/tokens.css      # Single source of truth for color schemes
└── proxy.ts               # next-intl middleware
```

## Related

- [lahza](https://github.com/PandaX185/lahza) — Go API: multi-clinic appointments, schema-per-clinic isolation, scheduling, notifications, Prometheus metrics.
