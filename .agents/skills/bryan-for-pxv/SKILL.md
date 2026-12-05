---
name: bryan-for-pxv
description: Workspace boundaries, live Google Drive source-of-truth workflows, and technical conventions for the Bryan for PXV campaign project. Use whenever working on Bryan for PXV campaign management tooling, web content, research automation, or candidate persona alignment.
---
# Bryan for PXV — Project & Technical Workflow Skill

## 1. Strict Separation of Concerns (Three-Pillar Workspace)

1. **Google Drive (`PHX Borough Council/` pinned folder in `<project_resources>`) — Canonical Content Source of Truth**
   - Holds the live 4-domain campaign document suite (`01` Philosophy & Persona + `02` Fact Base & Research → `03` Positions & Policy Framework → `04` Public Candidate Biography).
   - **NEVER duplicate or commit Drive document prose, exported Markdown snapshots, or copied fact tables into Git.**
   - Always inspect `<project_resources>` for the pinned Drive folder ID, list its current documents dynamically via `gdrive readonly ls <FOLDER_ID>`, and read or edit documents live via `gdocs` / `gdrive` (using scratch/temp paths outside the repo when exporting for inspection, and respecting `gdocs` Granular Safe Mode to preserve comments and anchors).

2. **`bryan-emmanuel/bryanforpxv` (`/home/antigravity/bryan-emmanuel/bryanforpxv`) — Technical Support & Web Repository**
   - Dedicated exclusively to technical campaign management support (`src/`), automation scripts, data/validation pipelines, agent configuration (`.agents/`), and future campaign web content (`web/`).
   - Keep `drive-exports/`, `tmp/`, `scratch/`, and `.env*` out of version control.

3. **`bryan-emmanuel/Synchro` (`/home/antigravity/bryan-emmanuel/Synchro`) — Companion Persona System**
   - Separate, independent repository pinned in the workspace because it captures and evolves Bryan's persona, guiding principles (`memory/principles/`), and agentic decision framework over time.
   - Do **not** put campaign-specific files, PRs, or `.agents/environment.json` changes into `Synchro` unless the user explicitly asks to modify `Synchro` itself. Treat `Synchro` as read-only persona/principles context during campaign tasks.

## 2. Campaign Technical & Web Conventions

- **Local Shorthand (`PXV`, never `PHX`)**: In all public-facing web routes, metadata, SEO titles, slugs, and copy, use `PXV` (the recognized Phoenixville shorthand, as in `bryanforpxv`), never `PHX` (associated with Phoenix, AZ). Note: the pinned Drive folder itself is named `PHX Borough Council/` as an internal container name; keep public artifacts strictly `PXV` / `Phoenixville`.
- **Verification Discipline**: Any campaign web component, structured data generator, or script that surfaces municipal statistics, dates, tax/budget figures, or policy positions must pull or validate against the live upstream Google Docs (`02` Fact Base and `03` Positions) rather than hardcoding unverified guesses.
