# bryanforpxv

Technical support, campaign management tooling, and GitHub Pages campaign website (`bryanforpxv.com`) for **Bryan for PXV**.

## Architecture & Source-of-Truth Boundaries

This project spans three distinct resources, each with a clear role and zero content duplication:

1. **Google Drive (`PHX Borough Council/` pinned folder)** — Canonical single source of truth for the 4-domain campaign document suite (`01` Philosophy & Persona + `02` Fact Base → `03` Positions → `04` Public Biography). Always read and edit those documents live via Google Drive / Google Docs tools rather than duplicating their contents into Git.
2. **`bryan-emmanuel/bryanforpxv` (this repository)** — Public GitHub Pages site (`docs/`), campaign technical support (`src/`), and agent environment & workflow skills (`.agents/`).

## Layout

- `docs/` — Static GitHub Pages campaign site (`index.html`, `styles.css`, `main.js`, `favicon.svg`, `CNAME`, `.nojekyll`).
- `.github/workflows/pages.yml` — GitHub Actions deployment workflow for GitHub Pages.
- `.agents/environment.json` — Cloud environment setup hook for this repository.
- `.agents/skills/bryan-for-pxv/SKILL.md` — Agent skill defining workspace boundaries, `Synchro` → Drive persona synthesis workflows, **Progressive Detail** conventions, and naming rules (`PXV`).
- `src/` — TypeScript utilities and technical automation for campaign management.

## Development

```bash
npm ci
npm run typecheck
npm run build
npm run dev   # Preview docs/ locally on port 8080
```
