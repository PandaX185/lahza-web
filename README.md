# Lahza (لحظة) — Web

Appointments, queue, and payments for your clinic — in one place. Built with Next.js (App Router) + next-intl (ar/en, RTL) + Tailwind/shadcn-ui, with a custom theme system whose single source of truth lives in `src/styles/tokens.css`.

## Getting Started

Run `make <target>` (see `Makefile` — install, dev, build, lint, typecheck, test, ci). The development server is started with `make dev` (Next.js on `http://localhost:3000`).

## Stack

- **App Router** with `[locale]` as the root layout — `/en` and `/ar` are statically pre-rendered via `next/root-params`.
- **next-intl** for translations and the locale switcher (middleware lives in `src/proxy.ts`).
- **Custom theming**: light/dark/system with a no-FOUC bootstrap (`next/script`), tokens defined once in `src/styles/tokens.css`.
- **shadcn/ui** components; `cn()` in `src/lib/utils.ts`.
- **Vitest** + Testing Library for unit tests; `make ci` runs fmt-check → lint → typecheck → test → build.
- **Dev API proxy**: `src/app` rewrites `/api/*` to the Lahza Go backend at `http://localhost:8080` (`API_PROXY_TARGET`).

## Layout

```
src/
  app/[locale]/   route segments (layout, page)
  components/     UI + locale switcher + theme toggle
  i18n/           routing, navigation, request config
  lib/            theme + utils
  messages/       en.json, ar.json
  styles/         tokens.css (single source of truth for all color schemes)
  proxy.ts        next-intl middleware
```
