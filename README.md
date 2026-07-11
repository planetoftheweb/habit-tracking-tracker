# Habit Tracking Tracker

A habit tracker built around tiny daily wins instead of streaks. See
[PRD.md](PRD.md) for product scope, [AGENTS.md](AGENTS.md) for agent rules,
and [DESIGN.md](DESIGN.md) for the visual contract.

## Run it

```bash
npm install
npm run dev       # local dev at http://localhost:5173
npm run build     # production build with PWA service worker
npm run preview   # serve the production build
```

## How it's put together

- **Stack:** Vite + React + TypeScript, single-origin static PWA.
- **Storage:** [src/storage.ts](src/storage.ts) is the app's single storage
  layer (localStorage). Components never touch persistence directly.
- **Forgiveness logic:** [src/forgiveness.ts](src/forgiveness.ts) owns every
  word the app says about time passing. Gaps and misses are never counted or
  mentioned. Per AGENTS.md, don't change this layer without explicit sign-off.
- **Design tokens:** [src/tokens.css](src/tokens.css) is the single source of
  visual truth, derived from DESIGN.md. Light and dark themes both ship.

## v1 boundaries

No streaks, no social features, no native apps, no AI coaching, no wearable
integrations (AGENTS.md tripwires). Auth and payments are stubbed: data is
local-first, export is a JSON download, the three-habit free limit applies to
everyone, and custom celebration icons show a paid-membership note.
