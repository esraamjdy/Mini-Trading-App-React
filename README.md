# Mini Trading Website

A frontend stock-tracking and mini trading interface built with React, TypeScript, and Vite. It lets users browse mock stocks, inspect historical price charts, manage a watchlist, and see simulated live price updates.

**Live Demo:** https://mini-trading-app-react.vercel.app/

## Features

- Home dashboard
- Markets page with stock search and sorting
- Stock details with historical price charts and time-range selection
- Watchlist with `localStorage` persistence
- Simulated live stock price updates

## Screenshots

### Home Dashboard
![Home Dashboard](screenshots/home_dashboard.png)

### Markets
![Markets](screenshots/markets.png)

### Stock Details
![Stock Details](screenshots/stock_details.png)

### Watchlist
![Watchlist](screenshots/watchlist.png)

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router (`react-router-dom`)
- Recharts (`recharts`)
- Lucide React (`lucide-react`)
- Vitest (`vitest`)
- Plain CSS with custom properties

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run tests:

```bash
npm test
```

## Project Structure

```text
.
├── .agents/              # Project rules and skills
├── prompts/              # Prompt log and notes
│   ├── prompts.md
│   └── README.md
├── screenshots/          # Application screenshots
├── src/
│   ├── app/              # App root and routing
│   ├── components/
│   │   ├── common/       # Shared UI components (PageHeader, Toast, WatchlistEmpty)
│   │   ├── layout/       # AppShell, Sidebar, Topbar
│   │   └── stocks/       # RollingPrice, StockList, StockLogo
│   ├── data/             # Mock stock list and historical price data
│   ├── features/
│   │   ├── home/         # Home dashboard page
│   │   ├── markets/      # Markets page
│   │   ├── stock-details/# Stock details page, PriceChart, TimeRangeSelector
│   │   └── watchlist/    # Watchlist page
│   ├── hooks/            # useLivePrices, useWatchlist
│   ├── services/         # Simulated WebSocket service (mockSocket)
│   ├── styles/           # Global styles and CSS variables
│   ├── types/            # Shared TypeScript types
│   ├── utils/            # Formatting helpers and tests
│   └── main.tsx          # Entry point
├── AI_WORKFLOW.md        # AI-assisted workflow documentation
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Key Technical Decisions

- **Local mock data:** Uses static stock and historical price datasets in `src/data/` instead of a backend API so the app runs standalone.
- **Context API for shared state:** Uses React Context (`useWatchlist` and `useLivePrices`) to share watchlist items and live price updates across pages without adding a state management library.
- **`localStorage` persistence:** Saves watchlist symbols in browser `localStorage` so selections persist across reloads.
- **Co-located components and styles:** Keeps each component's `.tsx` and `.css` files in the same folder to keep styles scoped and easy to locate.
- **Simulated live updates:** Generates periodic price ticks client-side in `src/services/mockSocket.ts` instead of connecting to a real WebSocket server.

## Testing

Unit tests cover the formatting utilities (`src/utils/formatters.test.ts`) and the mock socket service (`src/services/mockSocket.test.ts`), with 7 tests across 2 test files.

Run the test suite with:

```bash
npm test
```

## Implementation Notes

All stock data and historical series are mocked locally in `src/data/`. Live price updates are simulated client-side through `src/services/mockSocket.ts` and `src/hooks/useLivePrices.tsx` rather than connecting to a real trading API or WebSocket server.

## AI-Assisted Development

This repository includes documentation of the AI-assisted workflow used during development in `AI_WORKFLOW.md`, along with a prompt log in `prompts/prompts.md` (see `prompts/README.md` for details).
