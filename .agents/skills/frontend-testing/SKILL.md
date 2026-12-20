---
name: frontend-testing
description: >-
  Workflow for writing focused, deterministic unit and component tests for
  formatters, custom hooks, and core user interactions.
---

# Frontend Testing Workflow

## 1. Prioritize High-Value Targets
- **Formatters & utils:** price formatting, percentage change signs, market cap abbreviations, and edge values (`0`, negative, large numbers).
- **Custom hooks:** watchlist add/remove/persistence and live price subscription/cleanup.
- **Core UI flows:** search filtering, category filtering, sorting, and watchlist toggling.

## 2. Keep Tests Deterministic
- Use fixed mock stock fixtures rather than random data in assertions.
- Use fake timers when testing intervals, price ticks, or reconnection delays.
- Clean up `localStorage` and mocks between tests.

## 3. Assert User-Visible Behavior
- Query elements by accessible roles, labels, and visible text rather than internal CSS classes.
- Verify both happy paths and edge states (no search results, empty watchlist, unknown stock symbol).
