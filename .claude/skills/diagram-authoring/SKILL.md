---
name: diagram-authoring
description: Create original SVG concept diagrams for Photarc (exposure triangle, depth of field, light path, Kelvin scale, histogram anatomy, rule-of-thirds grid, focal-length angles, etc.), license-free and dual-theme-safe, with Vietnamese labels, then embed them. Use whenever a curriculum concept would be clearer as a diagram or an existing diagram needs editing. NOT for real-world photos (image-sourcing).
---

# Diagram authoring

Hand-authored SVG teaches concepts better than stock photos for a first-principles curriculum, and carries **zero licensing risk**. Save to `docs/public/images/diagrams/<name>.svg` (served at `/images/diagrams/<name>.svg`).

## Style conventions (match the existing diagrams)

- **Canvas:** `<svg viewBox="0 0 W H" ...>` with `font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"`, and `role="img" aria-label="<mô tả tiếng Việt>"`.
- **Dual-theme safe:** draw everything on a light rounded panel so it reads on both light and dark site themes:
  `<rect x="2" y="2" width="W-4" height="H-4" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>`
- **Palette:** title `#1e293b`, secondary text `#64748b`/`#94a3b8`, theme blue `#3c6e9e`, warm `#e0883b`/`#b45309`, green `#4a9d6a`/`#2f7a4f`, purple `#9b5de5`/`#7b3fc4`.
- **Title** at top (`font-size ~22, font-weight 700`), optional subtitle, a one-line takeaway at the bottom in muted color.
- **Vietnamese labels**, terminology consistent with `CONTRIBUTING.md` (e.g. khẩu độ, tốc độ màn trập, độ sâu trường ảnh).

## Embedding

Place right after the page's `**Cần biết trước:**` line:

```markdown
![<mô tả tiếng Việt đầy đủ của sơ đồ>](/images/diagrams/<name>.svg)
```

Coordinate with page-writer so you both don't edit the same line.

## Quality rules (why)

- **Well-formed XML** — the build copies SVGs verbatim; a malformed tag renders broken. Self-check by parsing: `python3 -c "import xml.dom.minidom;xml.dom.minidom.parse('docs/public/images/diagrams/<name>.svg')"`.
- **Legible, not cluttered** — if a concept needs many labels, simplify or split. The diagram should be readable at content width without zooming.
- **Self-contained** — no external fonts/images; inline everything (the site CSP and offline build require it).
