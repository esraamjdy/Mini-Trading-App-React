---
name: code-review
description: >-
  Structured checklist for reviewing React, TypeScript, CSS, and real-time code
  for bugs, readability, type safety, performance, and maintainability.
---

# Code Review Checklist

## 1. Correctness & Edge Cases
- [ ] All user flows handle empty, loading, error, and unknown-symbol states.
- [ ] Async effects, timers, and subscriptions clean up properly on unmount or dependency change.
- [ ] No stale closures in event listeners or intervals.

## 2. Type Safety & Readability
- [ ] No `any` types or unsafe type assertions.
- [ ] Functions and components are concise, single-purpose, and easy to follow.
- [ ] No duplicated logic that belongs in a shared helper or hook.

## 3. Performance & React Hooks
- [ ] No unnecessary `useEffect` used to mirror props or derive state.
- [ ] Keys in lists are stable and unique (e.g. stock `symbol`, never array index for dynamic lists).
- [ ] Re-renders from frequent price updates are scoped to the components that need them.

## 4. UI, CSS & Accessibility
- [ ] Uses CSS custom properties from `src/styles/variables.css` rather than hardcoded colors.
- [ ] Tables and charts do not overflow horizontally on narrow screens.
- [ ] Interactive elements are keyboard-accessible with visible focus states.
