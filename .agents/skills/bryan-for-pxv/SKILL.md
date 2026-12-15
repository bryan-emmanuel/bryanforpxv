---
name: bryan-for-pxv
description: Workspace boundaries, live Google Drive source-of-truth workflows, Synchro persona synthesis, Progressive Detail conventions, and technical standards for the Bryan for PXV campaign project. Use whenever working on Bryan for PXV campaign documents, social/print copy, campaign management tooling, web content, or candidate persona alignment.
---
# Bryan for PXV — Project, Persona & Technical Workflow Skill

## 1. Two-Pillar Architecture & Information Flow

```
Google Drive: PHX Borough Council/
  ├── 01 + 02 → 03 → 04 (Internal Strategy, Fact Base, Positions & Bio Tiers — never duplicated into Git)
  └── Site content (Collaborative YAML draft for bryanforpxv.com)
        │  published & validated against schemas/site-content.schema.json
        ▼
bryan-emmanuel/bryanforpxv: content/site.yaml ──(npm run build:site)──▶ docs/index.html
```

1. **Google Drive (`PHX Borough Council/` folder — `1dXyRpBEQSsbEnOB8HCNz8lso5Ch7Lc0-`) — Canonical Campaign Source of Truth**
   - Holds the live 4-domain campaign document suite (`01` Philosophy & Persona + `02` Fact Base & Research → `03` Positions & Policy Framework → `04` Public Candidate Biography) **plus** `Site content` (`14iTfrPzHOuEexUyiW4ZeF2EvpEAYGDi4XoZS7wZ3wuM`), which stores a literal fenced `yaml` block matching `content/site.yaml` for collaborator review.
   - **NEVER duplicate or commit internal Drive strategy/research documents (`01`–`04`) or copied fact tables into `bryanforpxv`.** Only `Site content` is published into `content/site.yaml`.
   - List current documents dynamically via `gdrive readonly ls <FOLDER_ID>`, and read or edit documents live via `gdocs` / `gdrive` (exporting only to temporary/scratch paths outside Git when inspecting, and respecting `gdocs` metadata/comment preservation rules).

2. **`bryan-emmanuel/bryanforpxv` — Website Content Schema, Generator & GitHub Pages Repository**
   - `content/site.yaml` holds the published website copy (validated against `schemas/site-content.schema.json`), separating copy management from HTML/CSS rendering (`src/site-content.ts` → `docs/index.html`).
   - Do not hand-edit `docs/index.html` prose directly; update `content/site.yaml` (synced from Drive `Site content`) and run `npm run build:site` (`npm run check:site` verifies sync).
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
