# bryanforpxv

Technical support, campaign management tooling, and GitHub Pages campaign website (`bryanforpxv.com`) for **Bryan for PXV**.

## Architecture & Source-of-Truth Boundaries

This project spans three distinct resources, each with a clear role and zero content duplication:

1. **`bryan-emmanuel/Synchro` (pinned companion repository)** — Captures and evolves Bryan's persona, foundational principles (`memory/principles/`), and decision heuristics over time. Serves as an upstream source of persona context when developing or refining campaign framing (such as the Philosophy & Decision Framework document), while remaining an independent codebase.
2. **Google Drive (`PHX Borough Council/` pinned folder)** — Canonical single source of truth for the 4-domain campaign document suite (`01` Philosophy & Persona + `02` Fact Base → `03` Positions → `04` Public Biography). Always read and edit those documents live via Google Drive / Google Docs tools rather than duplicating their contents into Git.
3. **`bryan-emmanuel/bryanforpxv` (this repository)** — Public GitHub Pages site (`docs/`), campaign technical support (`src/`), and agent environment & workflow skills (`.agents/`).

## Layout

- `docs/` — Static GitHub Pages campaign site (`index.html`, `styles.css`, `main.js`, `favicon.svg`, `CNAME`, `.nojekyll`).
- `.github/workflows/pages.yml` — GitHub Actions deployment workflow for GitHub Pages.
- `.agents/environment.json` — Cloud environment setup hook for this repository.
- `.agents/skills/bryan-for-pxv/SKILL.md` — Agent skill defining workspace boundaries, `Synchro` → Drive persona synthesis workflows, **Progressive Detail** conventions, and naming rules (`PXV`).
- `src/` — TypeScript utilities and technical automation for campaign management.

## GitHub Pages & Custom Domain Setup (`bryanforpxv.com`)

`docs/CNAME` is preconfigured for `bryanforpxv.com`.

1. **Enable GitHub Pages** in repository **Settings → Pages**:
   - Choose **Source: GitHub Actions** (uses `.github/workflows/pages.yml`) *or* **Deploy from a branch** (`main`, `/docs`).
   - *(Note: GitHub Free requires the repository to be Public to serve GitHub Pages; GitHub Pro supports public Pages from Private repositories.)*
2. **Point Primary Domain (`bryanforpxv.com`) DNS:**
   - **Apex `A` records (`@`)** → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **Apex `AAAA` records (`@`, optional IPv6)** → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - **`www` `CNAME` record** → `bryan-emmanuel.github.io`
   - Once DNS resolves, check **Enforce HTTPS** in **Settings → Pages**.
3. **Secondary Domains (301 Redirects at Registrar/DNS Host):**
   - Configure registrar HTTP/HTTPS 301 forwarding from `bryanforphoenixville.com`, `bryanforcouncil.com`, and `bryanemmanuel.com` → `https://bryanforpxv.com`.

## Development

```bash
npm ci
npm run typecheck
npm run build
npm run dev   # Preview docs/ locally on port 8080
```
