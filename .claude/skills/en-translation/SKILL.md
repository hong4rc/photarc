---
name: en-translation
description: Translate approved Vietnamese Photarc pages into the English mirror under /en/, preserving structure, frontmatter, terminology, images, and link integrity. Use only when English translation of curriculum content is explicitly requested ("translate to English", "add the English version", "fill /en/"). NOT for writing original Vietnamese content (page-authoring) or for non-curriculum text.
---

# English translation

Vietnamese is the source of truth; English is a faithful mirror at the matching `/en/` path. The two editions must stay structurally parallel so future edits map 1:1.

## How

- **Translate from the finished VN page**, section by section — keep the same headings, callouts, tables, and embedded images (same `/images/...` paths; images are shared, not duplicated).
- **Terminology:** use the original English term from the `CONTRIBUTING.md` table (e.g. khẩu độ → aperture, tốc độ màn trập → shutter speed). The English page uses the English term as primary.
- **Links:** keep the slug, prefix with `/en/` (e.g. VN `/foundations/aperture` → EN `/en/foundations/aperture`) so the English edition is self-contained.
- **Frontmatter:** translate `title`/`description`; keep colon-quoting.
- **Voice:** natural English in the same warm, why-before-how tone — translate meaning, not words.

## Path mapping

`docs/<section>/<slug>.md` → `docs/en/<section>/<slug>.md`. Create section dirs under `docs/en/` as needed.

## After translating

Report which `en` locale **nav entries** are now needed (in `docs/.vitepress/config.mjs`'s `locales.en.themeConfig.nav`) so the orchestrator wires them — keep the English nav growing only as pages are actually translated, so there are no dead links.

## Principles

- **Never translate unapproved content** — wait until the VN page has passed review/build.
- **Parallel structure** — if you reorder or merge in English, the editions drift; don't.
