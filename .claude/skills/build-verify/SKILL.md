---
name: build-verify
description: Run the VitePress build (the dead-link + YAML gate) and the bundled consistency checks (referenced images exist on disk, frontmatter colon-quoting, sidebar links resolve), then report PASS/FAIL with exact failing files. Use before declaring any Photarc change done, and on "build it / does it build / verify the site / check links". Deterministic. NOT for subjective content quality (content-review).
---

# Build verify

The deterministic green/red gate. Nothing ships until this passes.

## Run order

1. **Build (primary gate):**
   ```bash
   bun install   # only if node_modules missing
   bun run build
   ```
   VitePress **fails the build on dead internal links and invalid YAML frontmatter**, so a clean build already covers those. Capture the exact error file:line on failure.

2. **Bundled consistency checks** (what the build does *not* catch):
   ```bash
   python3 .claude/skills/build-verify/scripts/check_consistency.py
   ```
   It verifies: every `/images/...` reference in `docs/**/*.md` exists under `docs/public/`; frontmatter `title`/`description` with an unquoted colon (would break a future build); **duplicate (byte-identical) image files** (a re-downloaded copy that should reuse the existing file / link to the lesson that uses it); and reports orphaned image files. Exit non-zero = fail.

## Output

Write `_workspace/05_build_<run>.md`: `PASS` or `FAIL`, and for each failure the file:line, the cause, and the suggested owner:
- dead link / missing prereq page → **page-writer**
- missing `/images/photos/...` → **image-curator**
- missing `/images/diagrams/...` or malformed SVG → **diagram-smith**
- unquoted-colon YAML → **page-writer**

## Principles

- **Facts, not fixes.** Report exact failing locations; let the owning agent fix, then re-run.
- **Re-run after each fix round**; report only what still fails.
- If `bun` is missing, report the failing command and suggest `bun install` — don't guess.
