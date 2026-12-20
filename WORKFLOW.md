# Development Workflow

This document outlines the workflow I planned and followed to build the Sarwa Mini Trading App, and how I used Antigravity to help execute each stage under my direction.

## 1. Planning & Setup

Before writing code, I defined the scope, stack, and conventions:

- **Stack:** React 19, TypeScript, Vite, React Router, Recharts, Lucide React, Vitest, and plain CSS with custom properties.
- **Structure:** Feature-based folders (`src/features/`), co-located component stylesheets, and separate layers for `hooks/`, `services/`, `data/`, `types/`, and `utils/`.
- **AI Guidelines:** Added workspace rules and skills under `.agents/` so AI-generated code followed the project conventions from the start.

## 2. Step-by-Step Build Phases

I broke implementation into focused phases and moved through them sequentially:

1. **Foundation:** Project setup, TypeScript domain types (`src/types/stock.ts`), CSS variables/global styles, and mock datasets (`src/data/`).
2. **Layout & Navigation:** `AppShell`, responsive `Sidebar`, `Topbar` with stock search, and routing (`src/app/routes.tsx`).
3. **Core Features:**
   - Home dashboard (`src/features/home/`)
   - Markets list with sorting (`src/features/markets/`)
   - Stock details with historical charts and time-range selector (`src/features/stock-details/`)
   - Watchlist with `localStorage` persistence (`src/features/watchlist/`, `src/hooks/useWatchlist.tsx`)
4. **Live Price Simulation:** Client-side mock socket (`src/services/mockSocket.ts`), `LivePricesProvider` (`src/hooks/useLivePrices.tsx`), and `RollingPrice` digit transitions.
5. **Quality & Polish:** Unit tests, code review, UI/UX refinements, and targeted comments for non-obvious logic.
6. **Deployment & Fixes:** Production build verification, fixing `backdrop-filter` minification in `Topbar.css`, and adding `vercel.json` for SPA route rewrites on Vercel.
7. **Documentation:** Updating `README.md`, `WORKFLOW.md`, `PROMPTS.md`, and adding screenshots.

## 3. How I Worked with AI

I used Antigravity to speed up execution within my plan, not to drive the architecture:

- I assigned one clear, scoped task per prompt rather than asking for the whole app at once.
- I reviewed AI output before accepting it and adjusted anything that didn't match my design or standards (such as keeping plain CSS, avoiding extra dependencies, and keeping components co-located with their styles).
- I used AI for debugging, code review, drafting unit tests, and tightening documentation against the actual codebase.

The prompts used during development are logged in `PROMPTS.md`.

## 4. Verification Loop

After each phase or fix, I verified changes with:

1. **Tests:** `npm test` (Vitest)
2. **Build:** `npm run build` (`tsc -b && vite build`)
3. **Manual Checks:** Testing navigation, search, sorting, time-range charts, watchlist persistence, live ticks, and responsive layouts in the browser (`npm run dev`).
