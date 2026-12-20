---
name: web-design-guidelines
description: >-
  Review UI code for web interface, accessibility, typography, layout, and
  interaction design best practices.
---

# Web Design Guidelines

## 1. Visual Hierarchy & Typography
- Keep headings, labels, and primary values clearly differentiated by size and weight.
- Use `font-variant-numeric: tabular-nums` for prices, percentages, and volumes so updating numbers never shift layout.
- Truncate long company names cleanly (`text-overflow: ellipsis`) rather than wrapping awkwardly.

## 2. Color & Contrast
- Maintain strong text contrast on both `--color-bg` and `--color-surface`.
- Reserve `--color-positive` and `--color-negative` for price movements and chart trends.
- Never rely on color alone—pair movement colors with `+` / `-` signs.

## 3. Accessibility & Keyboard Navigation
- Use semantic landmarks (`<nav>`, `<main>`, `<header>`) and native `<button>` / `<a>` elements.
- Provide descriptive `aria-label`, `aria-pressed`, `aria-expanded`, and `aria-live="polite"` attributes for interactive controls and status updates.
- Preserve visible `:focus-visible` outlines on all focusable elements.

## 4. Layout & Interactions
- Prevent horizontal overflow on mobile and desktop viewports.
- Keep animations subtle and purposeful (e.g., `RollingPrice` digit transitions).
- Ensure every view handles empty, loading, error, and not-found states gracefully.
