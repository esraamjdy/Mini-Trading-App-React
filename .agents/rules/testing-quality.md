---
trigger: always_on
---

# Testing & Verification Standards

## Verification Before Completion
- Run `npm.cmd run build` (`tsc -b && vite build`) after changes to confirm TypeScript compilation and Vite bundling succeed with zero errors.
- Verify interactive flows in the browser (`npm.cmd run dev`), including navigation, responsive breakpoints, and edge cases.

## Testing Expectations
- Focus tests on meaningful behavior rather than implementation details:
  - Pure utility functions (price, percentage, and market-cap formatters).
  - Custom hooks (watchlist persistence/toggling, live price subscription/cleanup).
  - Core user interactions (searching, filtering, sorting, and adding/removing watchlist items).
- Keep tests deterministic by mocking timers or WebSocket emitters where appropriate.
