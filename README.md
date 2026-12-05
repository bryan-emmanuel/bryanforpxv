# bryanforpxv

Technical support, campaign management tooling, and future web infrastructure for **Bryan for PXV**.

## Architecture & Source-of-Truth Boundaries

This repository intentionally stores **code, technical workflows, and future web infrastructure only** — never copies of narrative or policy documents maintained in Google Drive:

1. **Google Drive (`PHX Borough Council/` pinned folder)** — Canonical single source of truth for campaign documents (philosophy, empirical fact base, policy positions, and public biography). Always read and edit those documents live via Google Drive / Google Docs tools rather than duplicating their contents into Git.
2. **`bryan-emmanuel/bryanforpxv` (this repository)** — Campaign technical support (`src/`), agent environment & workflow skills (`.agents/`), and future campaign web content (`web/`).
3. **`bryan-emmanuel/Synchro` (companion repository, pinned in cloud workspace)** — Independent system designed to capture and evolve Bryan's persona, principles, and decision heuristics over time. Related as upstream persona context, but maintained as its own separate codebase.

## Layout

- `.agents/environment.json` — Cloud environment setup hook for this repository.
- `.agents/skills/bryan-for-pxv/SKILL.md` — Agent skill defining workspace boundaries, live Google Drive lookup workflows, and naming conventions (`PXV`).
- `src/` — TypeScript utilities and technical automation for campaign management.
- `web/` *(planned)* — Future campaign website and interactive web assets.

## Development

```bash
npm ci
npm run typecheck
npm run build
```
