# bryanforpxv

Technical support, campaign management tooling, and future web infrastructure for **Bryan for PXV**.

## Architecture & Source-of-Truth Boundaries

This project spans three distinct resources, each with a clear role and zero content duplication:

1. **`bryan-emmanuel/Synchro` (pinned companion repository)** — Captures and evolves Bryan's persona, foundational principles (`memory/principles/`), and decision heuristics over time. Serves as an upstream source of persona context when developing or refining campaign framing (such as the Philosophy & Decision Framework document), while remaining an independent codebase.
2. **Google Drive (`PHX Borough Council/` pinned folder)** — Canonical single source of truth for the 4-domain campaign document suite (`01` Philosophy & Persona + `02` Fact Base → `03` Positions → `04` Public Biography). Always read and edit those documents live via Google Drive / Google Docs tools rather than duplicating their contents into Git.
3. **`bryan-emmanuel/bryanforpxv` (this repository)** — Campaign technical support (`src/`), agent environment & workflow skills (`.agents/`), and future campaign web content (`web/`).

## Layout

- `.agents/environment.json` — Cloud environment setup hook for this repository.
- `.agents/skills/bryan-for-pxv/SKILL.md` — Agent skill defining workspace boundaries, `Synchro` → Drive persona synthesis workflows, live Google Drive lookup rules, and naming conventions (`PXV`).
- `src/` — TypeScript utilities and technical automation for campaign management.
- `web/` *(planned)* — Future campaign website and interactive web assets.

## Development

```bash
npm ci
npm run typecheck
npm run build
```
