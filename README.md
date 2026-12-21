# bryanforpxv

Static campaign website and GitHub Pages generator for **Bryan for PXV** (`bryanforpxv.com`).

## Layout

- `content/site.yaml` — Structured YAML source for all published website copy.
- `schemas/site-content.schema.json` — JSON Schema defining and validating `content/site.yaml` (`meta`, `header`, `hero`, `snapshot`, `sections`, `footer`).
- `src/` — TypeScript validator and deterministic static HTML generator (`src/site-content.ts`, `src/cli.ts`).
- `docs/` — Static GitHub Pages site (`index.html` generated from `content/site.yaml`, plus `styles.css`, `main.js`, `favicon.svg`, `assets/`, `CNAME`, `.nojekyll`).
- `.github/workflows/pages.yml` — GitHub Actions workflow that validates `content/site.yaml`, renders `docs/index.html`, and deploys `docs/` to GitHub Pages.

## Development

```bash
npm ci
npm run typecheck
npm run validate:site   # Validate content/site.yaml against schemas/site-content.schema.json
npm run build:site      # Validate content/site.yaml and regenerate docs/index.html
npm run check:site      # Verify docs/index.html is in sync with content/site.yaml
npm run dev             # Preview docs/ locally on port 8080
```
