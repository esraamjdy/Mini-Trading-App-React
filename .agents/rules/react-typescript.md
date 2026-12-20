---
trigger: always_on
---

# React & TypeScript Standards

## Type Safety
- Use strict TypeScript across all `.ts` and `.tsx` files.
- Never use `any`; use explicit interfaces, union types, or `unknown` with type guards.
- Define domain types (such as `Stock`, `PricePoint`, and watchlist state) in `src/types/` and import them consistently across services, hooks, and components.

## Component Design & Separation of Concerns
- Keep components small, single-purpose, and focused on presentation or a clear unit of interaction.
- Separate business logic, data formatting, and state management from UI components:
  - Pure formatting helpers belong in `src/utils/`.
  - Mock data and simulated WebSocket services belong in `src/services/`.
  - Reusable stateful logic (e.g. watchlist, live prices) belongs in `src/hooks/`.

## React Hooks & Performance
- Follow the Rules of Hooks strictly.
- Derive state during render instead of syncing state with `useEffect` when a value can be computed from props, route params, or existing state.
- Clean up subscriptions, timers, and event listeners in `useEffect` return callbacks.
- Memoize expensive derived lists (e.g. filtered/sorted stocks) with `useMemo` only when needed, and avoid premature optimization.

## UI States & Error Handling
- Every data-driven view must handle loading, empty, error, and not-found states explicitly.
- Never swallow errors silently; surface clear, user-friendly fallback UI.
