---
name: bryan-for-pxv
description: Workspace boundaries, live Google Drive source-of-truth workflows, Synchro persona synthesis, Progressive Detail conventions, and technical standards for the Bryan for PXV campaign project. Use whenever working on Bryan for PXV campaign documents, social/print copy, campaign management tooling, web content, or candidate persona alignment.
---
# Bryan for PXV — Project, Persona & Technical Workflow Skill

## 1. Three-Pillar Architecture & Information Flow

```
bryan-emmanuel/Synchro (Upstream Persona, Principles & Heuristics)
        │  informs & refines (without coupling repos)
        ▼
Google Drive: PHX Borough Council/ (Canonical Campaign Content: 01 + 02 → 03 → 04)
        │  referenced live (never duplicated into Git)
        ▼
bryan-emmanuel/bryanforpxv (Campaign Technical Tooling & Future Web Content)
```

1. **`bryan-emmanuel/Synchro` (`/home/antigravity/bryan-emmanuel/Synchro`) — Upstream Persona & Decision-Framework Source**
   - Pinned to this project because it continuously captures and evolves Bryan's authentic decision-making persona, mental models, and heuristics over time.
   - **Where to look when developing or refining campaign philosophy & voice** (especially Drive Document `01 - Philosophy, Persona & Decision Framework` and its downstream cascade into `03 - Positions` and `04 - Public Biography`):
     - `memory/principles/*.yaml` — Canonical graph of `proposed`, `hardened`, and `ratified` principles, including `foundationalRule`, `reasoningScope` (`narrowingConstraints` and `judgmentLatitude`), and domain `manifestations`.
     - `memory/skills/` — Procedural decision patterns and scoped concerns hoisted from experience.
     - `archive/.synchro/identity/ledger.jsonl` — Historical philosophy and engineering-temperament ledger entries (e.g., *Design for N, Implement for 1*, boundary encapsulation, verification discipline).
   - **Translation guideline**: Translate Synchro's architectural/agentic framing into neighbor-scale, plainspoken municipal governance in Drive (never copy raw software jargon into voter-facing copy, and never commit campaign-specific files into `Synchro`).

2. **Google Drive (`PHX Borough Council/` pinned folder in `<project_resources>`) — Canonical Campaign Content Source of Truth**
   - Holds strictly the live 4-domain campaign document suite (`01` Philosophy & Persona + `02` Fact Base & Research → `03` Positions & Policy Framework → `04` Public Candidate Biography).
   - **NEVER duplicate or commit Drive document prose, exported Markdown snapshots, or copied fact tables into `bryanforpxv`.**
   - Always inspect `<project_resources>` for the pinned Drive folder ID, list current documents dynamically via `gdrive readonly ls <FOLDER_ID>`, and read or edit documents live via `gdocs` / `gdrive` (exporting only to temporary/scratch paths outside Git when inspecting, and respecting `gdocs` Granular Safe Mode to preserve comments and anchors).

3. **`bryan-emmanuel/bryanforpxv` (`/home/antigravity/bryan-emmanuel/bryanforpxv`) — Technical Support & Web Repository**
   - Dedicated exclusively to technical campaign management support (`src/`), automation scripts, data/validation pipelines, agent configuration (`.agents/`), and future campaign web content (`web/`).
   - Keep `drive-exports/`, `tmp/`, `scratch/`, and `.env*` out of version control.

## 2. Core Communication & Design Pattern: Progressive Detail

Apply **Progressive Detail (progressive disclosure)** broadly across all campaign materials, social profiles, print pieces, and web interfaces:
- Start concise at the outermost surface, then expand cleanly into richer context at each subsequent layer **without repeating identical phrasing on adjacent lines**.
- **Brand & Naming Expansion Ladder:**
  1. `Bryan Emmanuel` (durable person-first anchor for long-lived social/civic profiles like the Facebook Page) & `Bryan for PXV` / `@bryanforpxv` (campaign sign, handle, URL shorthand)
  2. `Bryan Emmanuel for Phoenixville` — Conversational / banner expansion
  3. `Bryan Emmanuel for Phoenixville Borough Council` — Full civic office title (placed in mutable bios, cover graphics, and campaign headers rather than locked into permanent profile names)
  4. `Bryan Emmanuel — Candidate for Phoenixville Borough Council, Middle Ward` — Formal ballot, press, and disclaimer identification
- **Policy, Social & Web Layout Expansion Ladder:**
  1. **Headline / 1-Line Takeaway** — Direct plainspoken claim naming the neighborhood problem and Council's role
  2. **Porch-and-Sidewalk Summary** — 3–4 conversational bullets covering lived Middle Ward context, statutory lane (Council vs. PASD/PennDOT/County), and concrete municipal action
  3. **Packet-Level Deep Dive** — Full PA Borough Code / MPC authority, verified Census/budget figures with vintage tags, capital/grant mechanics (PENNVEST, Multimodal, CDBG, IIJA/IRA), explicit trade-offs, and open empirical questions (mirroring the five-tier biography structure in Drive Document `04`).

## 3. Campaign Technical & Web Conventions

- **Local Shorthand (`PXV`, never `PHX`)**: In all public-facing web routes, metadata, SEO titles, slugs, and copy, use `PXV` (the recognized Phoenixville shorthand, as in `bryanforpxv`), never `PHX` (associated with Phoenix, AZ). Note: the pinned Drive folder itself is named `PHX Borough Council/` as an internal container name; keep public artifacts strictly `PXV` / `Phoenixville`.
- **Verification Discipline**: Any campaign web component, structured data generator, or script that surfaces municipal statistics, dates, tax/budget figures, or policy positions must pull or validate against the live upstream Google Docs (`02` Fact Base and `03` Positions) rather than hardcoding unverified guesses.
