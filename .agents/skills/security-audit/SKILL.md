---
name: security-audit
description: >-
  Checklist for auditing frontend React and TypeScript code for common security
  risks, secret exposure, unsafe DOM injection, and storage handling.
---

# Frontend Security Audit Checklist

## 1. Secrets & Sensitive Data
- [ ] No API keys, tokens, credentials, or `.env` secrets committed to the repository.
- [ ] Mock data contains no real user PII or sensitive internal endpoints.

## 2. XSS & Safe Rendering
- [ ] Avoid `dangerouslySetInnerHTML`, `eval`, or `new Function`.
- [ ] Render user input (such as search queries) safely via React JSX text interpolation.
- [ ] Validate or sanitize route parameters (`:symbol`) before lookups.

## 3. External Links & Assets
- [ ] External links opened in new tabs (`target="_blank"`) include `rel="noopener noreferrer"`.
- [ ] External image URLs (such as company logos) have safe `onError` fallbacks.

## 4. Client Storage & Dependencies
- [ ] Wrap `localStorage` reads/writes in `try/catch` and validate parsed shapes before use.
- [ ] Keep dependencies minimal and run `npm audit` to check for known vulnerabilities.
