---
name: css-design-system
description: >-
  Workflow for maintaining the plain CSS design system, CSS custom properties in
  variables.css, co-located component stylesheets, and responsive layouts.
---

# CSS Design System & Responsive Layout Workflow

## 1. Use Design Tokens (`src/styles/variables.css`)
- Reference CSS custom properties (`--color-bg`, `--color-surface`, `--color-text-primary`, `--color-positive`, `--color-negative`, `--space-*`, `--radius-*`) instead of hardcoded hex values.
- Keep `--color-positive` and `--color-negative` reserved for price movements and chart trends.

## 2. Co-locate Component Styles
- Place each component's `.css` file in its own folder alongside its `.tsx` file.
- Scope selectors using BEM naming (`.block__element--modifier`).

## 3. Responsive & Accessible Defaults
- Test layouts at desktop (`>1024px`), tablet (`768px–1024px`), and mobile (`<768px`) breakpoints.
- Ensure tables, lists, and charts never cause horizontal overflow.
- Preserve `:focus-visible` outlines for keyboard navigation.
