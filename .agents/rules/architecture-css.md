---
trigger: always_on
---

# Architecture, CSS & Dependency Conventions

## Folder Structure
- Organize code by feature and co-located component folders:
  - `src/app/` for app root and routing.
  - `src/components/layout/` and `src/components/common/` for shared UI, with each component and its `.css` file in its own folder (e.g. `PageHeader/PageHeader.tsx` + `PageHeader/PageHeader.css`).
  - `src/features/<feature>/` for page-level modules (`markets`, `stock-details`, `watchlist`).
  - `src/hooks/`, `src/services/`, `src/types/`, `src/utils/`, and `src/styles/`.

## CSS & Responsive Design
- Use plain CSS with CSS custom properties defined in `src/styles/variables.css` and base styles in `src/styles/global.css`.
- Do not introduce SCSS, Tailwind, or a CSS-in-JS library.
- Follow BEM-style class naming (`.block__element--modifier`) scoped to each component's CSS file.
- Ensure all layouts, tables, and charts work cleanly on both desktop and narrow/mobile screens without horizontal overflow.
- Preserve accessible keyboard focus (`:focus-visible`) and semantic HTML (`<nav>`, `<main>`, `<header>`, `<button>`, ARIA labels).

## Dependencies & Scope
- Do not install unnecessary libraries or UI frameworks; keep state management in React state and custom hooks.
- Only add packages that directly serve core requirements (such as `react-router-dom`, `lucide-react`, and a charting library like `recharts` when building the historical chart).
- Avoid overengineering or building abstractions before they are needed.
