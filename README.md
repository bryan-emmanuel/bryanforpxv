# bryanforpxv

Technical support, campaign management tooling, and GitHub Pages campaign website (`bryanforpxv.com`) for **Bryan for PXV**.

## Architecture & Source-of-Truth Boundaries

This project separates internal campaign strategy/research from public website content and rendering:

1. **Google Drive (`PHX Borough Council/` folder)**
   - **Internal 4-Domain Campaign Suite (`01` Philosophy & Persona + `02` Fact Base → `03` Positions → `04` Public Biography):** Canonical source of truth for strategy, research, and progressive bio tiers. Always read and edit live in Google Drive rather than duplicating into Git.
   - **Collaborative Website Draft (`Site content`):** Holds the schema-backed YAML block for `bryanforpxv.com` so reviewers can comment and suggest edits in Google Docs before publishing to GitHub.
2. **`bryan-emmanuel/bryanforpxv` (this repository)**
   - `content/site.yaml` — Published website content (1:1 YAML synced from the `Site content` Google Doc).
   - `schemas/site-content.schema.json` — JSON Schema defining all required page keys (`meta`, `header`, `hero`, `snapshot` list, `sections` list, `footer`).
   - `src/` — TypeScript validator, Drive-export YAML extractor, and static HTML generator (`src/site-content.ts`, `src/cli.ts`).
   - `docs/` — Generated static GitHub Pages campaign site (`index.html` compiled from `content/site.yaml`, plus `styles.css`, `main.js`, `favicon.svg`, `CNAME`, `.nojekyll`).

## Layout

- `content/site.yaml` — Structured YAML source for all public website copy.
- `schemas/site-content.schema.json` — JSON Schema validating `content/site.yaml`.
- `docs/` — Static GitHub Pages campaign site (`index.html`, `styles.css`, `main.js`, `favicon.svg`, `CNAME`, `.nojekyll`).
- `.github/workflows/pages.yml` — GitHub Actions workflow that validates `content/site.yaml`, renders `docs/index.html`, and deploys to GitHub Pages.
- `.agents/environment.json` — Cloud environment setup hook for this repository.
- `.agents/skills/bryan-for-pxv/SKILL.md` — Agent skill defining workspace boundaries, Drive → GitHub publishing workflows, **Progressive Detail** conventions, and naming rules (`PXV`).
- `src/` — TypeScript validation, Drive import, and static HTML rendering CLI.

## Development & Publishing Website Content

```bash
npm ci
npm run typecheck
npm run validate:site   # Validate content/site.yaml against schemas/site-content.schema.json
npm run build:site      # Validate content/site.yaml and regenerate docs/index.html
npm run check:site      # Verify docs/index.html is in sync with content/site.yaml
npm run dev             # Preview docs/ locally on port 8080
```

To publish collaborative edits from the Google Drive `Site content` doc (`14iTfrPzHOuEexUyiW4ZeF2EvpEAYGDi4XoZS7wZ3wuM`):

```bash
gdrive readonly export 14iTfrPzHOuEexUyiW4ZeF2EvpEAYGDi4XoZS7wZ3wuM /tmp/site-content.md --format md
npm run import:site -- /tmp/site-content.md --render
```
