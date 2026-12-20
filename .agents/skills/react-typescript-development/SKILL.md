---
name: react-typescript-development
description: >-
  Step-by-step workflow for building maintainable React and TypeScript components,
  custom hooks, and feature pages in this trading application.
---

# React & TypeScript Development Workflow

## 1. Define Data Contracts First
- Identify or add the required types in `src/types/` before writing UI code.
- Keep component props narrow and explicit; pass only the data and callbacks the component needs.

## 2. Build Reusable Logic in Hooks & Utils
- Extract pure formatting or calculation logic into `src/utils/`.
- Extract shared stateful behavior (e.g. watchlist state, live price subscriptions) into `src/hooks/`.
- Prefer derived values computed during render over extra `useState` + `useEffect` pairs.

## 3. Implement Co-located Component & CSS
- Create a dedicated folder for each new component (`ComponentName/ComponentName.tsx` and `ComponentName/ComponentName.css`).
- Use semantic HTML elements and accessible labels (`aria-label`, `aria-expanded`, `aria-live`) for interactive controls.
- Cover loading, empty, error, and not-found states explicitly.

## 4. Verify
- Run `npm.cmd run build` to confirm TypeScript types and Vite bundling pass.
- Check the rendered UI in `npm.cmd run dev` across desktop and mobile viewports.
