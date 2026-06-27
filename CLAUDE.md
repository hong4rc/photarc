# Photarc — project instructions

Photarc is a Vietnamese-first photography curriculum website (VitePress, Markdown-first, built with **bun**). Vietnamese is the default locale at `/`; English is reserved at `/en/` and added later. Content is published under CC BY-SA 4.0.

Run locally: `bun install` → `bun run dev` (preview) / `bun run build` (the build fails on dead links + invalid YAML, so it is the primary verification gate).

## Harness: Photarc curriculum authoring

**Goal:** Research → plan → write → illustrate → review → verify trustworthy, consistent, buildable beginner photography pages — understanding over memorization.

**Trigger:** When any Photarc content work is requested — add/expand/rewrite a page or section, add diagrams or photos, review/verify the site, translate to English, or a follow-up ("run again", "redo just the X part") — use the **`photarc-curriculum`** skill. It routes through a mandatory plan-approval GATE before any file is written. Simple one-off questions can be answered directly.
