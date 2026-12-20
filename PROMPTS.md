# Prompt Log

Key prompts used to build the Sarwa Mini Trading App, including where I pushed back on AI defaults and guided technical/UX decisions.

---

## 1. Foundation & Layout
- **Prompt:** *"I have prepared a project implementation plan for this Mini Trading App. Please review it and let's follow it step by step. Start with the project foundation...tell me the the steps before you implement"*
- **Pushback:**
  - *"why did you use lint i do not want it"*
  - *"i prefer css.. and make each file and its css file in one folder for more organized structure"*
  - *"remove the icon / don't add unused utility classes / remove sockets for now so I can go step by step, we willl add it later"*
- **Outcome:** Plain CSS with `variables.css`, co-located component folders, `AppShell`, `Sidebar`, `Topbar`, and routing. (`npm.cmd run build` + browser check)

## 2. AI Workflow Setup
- **Prompt:** *"I want to prepare the AI workflow and agent configuration for this React + TypeScript stock trading app. Do not build features, keep it lightweight, and do not invent unsupported config formats."*
- **Outcome:** Added `.agents/rules/`, `.agents/skills/` (including CSS, web design, and security), `AI_WORKFLOW.md`, and `prompts/`. Verified frontmatter and structure.

## 3. Types, Mock Data & Formatters
- **Prompts:**
  - *"let's now start at phase 2: Define TypeScript types for `Stock`, `PricePoint`, and watchlist state."*
  - *"Create a `stocks.ts` file inside `src/data` and add around 10 stocks using the `Stock` interface..."*
  - *"Create mock historical price data for all stocks... Make sure the last price matches each stock's current price."*
  - *"Create formatters.ts in utils..."*
- **Pushback:**
  - *"Create WatchlistState now, but defer UseWatchlistResult and watchlist action types until we implement the watchlist hook."*
  - *"Note that percentage values are already stored as percentages, so don't multiply them by 100."*
- **Outcome:** `stock.ts`, `stocks.ts`, `stockHistory.ts`, and `formatters.ts`. (`npm.cmd run build`)

## 4. Markets & Stock Details
- **Prompts:**
  - *"show the stocks data which is (mockStocks) in a list in the markets page and highlight most the symbol, name and the price and a disabled clickable star icon"*
  - *"build the stock details page... use Recharts for the chart and support all existing time ranges (1D, 1W, 1M, 1Y, ALL)"*
  - *"add company info to the stock details. show me the plan of working and do not  implement until i approve"*
- **Pushback:**
  - *"approved but do not display exchange or category labels."*
  - *"make the range filter simpler and below the chart"* / *"make only the active one highlighted"*
- **Outcome:** `StockList`, `StockDetailsPage`, `PriceChart`, and `TimeRangeSelector`. (`npm.cmd run build` + browser check)

## 5. Watchlist & Toast Feedback
- **Prompts:**
  - *"Let's implement the Watchlist... Keep the watchlist state shared between pages and save it in localStorage."*
  - *"When the user clicks the star button, show a small toast message confirming the action."*
- **Pushback:**
  - *"Just make sure the Star button doesn't trigger stock navigation, and handle invalid or duplicate data in localStorage."*
  - *"move the toast message to the top right of the page"*
- **Outcome:** `WatchlistProvider`, `useWatchlist` (validated/deduplicated `localStorage`), and top-right `Toast`. (Tested across all pages + refresh)

## 6. Live Prices & Animation
- **Prompts:**
  - *"Let's add live stock price updates using a mock WebSocket... Make sure the connection is cleaned up properly."*
  - *"make the stock price animation work digit by digit instead of animating the whole number"*
- **Pushback:**
  - *"Remove the simulated connection drops and auto reconnect logic. Use small, realistic price changes. Keep one shared live prices provider across all pages."*
  - *"make animation in numbers slower so the user can notice it"*
- **Outcome:** `mockSocket.ts`, `useLivePrices.tsx`, and `RollingPrice` (`650ms` digit-only roll). (`npm.cmd test` + `npm.cmd run build`)

## 7. Search, Sorting, Theme & Quality Review
- **Prompts:**
  - *"I want to search for stocks by company name or symbol. Show matching results while typing, and when I click a result, open its Stock Details page."*
  - *"add sorting to the list of stocks"* / *"make the theme light"*
  - *"Let's do a quality and UX review of the app before submitting it."*
  - *"Also, install Vitest and add a few simple tests for the formatters and mock socket, including unsubscribe behavior."*
- **Pushback:**
  - *"instead of featured stocks, make it Most Active Stocks... sorted by highest trading volume"*
  - *"keep green and red only for up and down price movement"*
- **Outcome:** Live search in `Topbar`, sorting on `MarketsPage`, light theme, and Vitest tests. (`npm.cmd test`: 7/7 passed, `npm.cmd run build`)

## 8. UI & Architecture Refinements
- **Prompts:**
  - *"create a reusable component for the watch list and use it the same in watchlist page and in home page watchlist section when watch list is empty only"*
  - *"remove the box around company info"* / *"add Company Info title above them"*
  - *"remove connection status from everywher"*
  - *"in the stock details page, make the symbol blow the company name not beside it and make it without brackets"*
  - *"fix the layout of header when scrolling and add glass effect on header"*
  - *"add the logo of each stock in the data and show it in every way related"* / *"no add the rel logos for these companies"*
- **Outcome:** Shared `WatchlistEmpty` (bookmark icon without circle), cleaner Company Info & Stock Details header, removed `ConnectionStatus`, and fixed glass header. Home stock-card volume display remained in place. (`npm.cmd run build`)

## 9. Final Consistency Check
- **Prompt:** *"Please check these final inconsistencies: make sure the README describes the app accurately, check if ConnectionStatus is still used, verify Most Active sorts by trading volume, and make sure README and prompts.md match the final implementation."*
- **Outcome:** Synced `README.md` and `prompts/prompts.md`, confirmed zero `ConnectionStatus` references in `src/`, and verified Most Active sorts by `volume` descending. (`npm.cmd test` + `npm.cmd run build`)
