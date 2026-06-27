---
name: curriculum-planning
description: Plan a Photarc curriculum page or section before writing — outline, prerequisites, cross-links, glossary additions, and required visuals. Produces the plan that goes to the human approval GATE. Use after research and before any writing, including "re-plan"/"restructure this section" requests. NOT for writing content (page-authoring) or gathering facts (photo-research).
---

# Curriculum planning

Turn a research brief into a concrete, approvable plan. The plan is the **gate artifact** — once a human approves it, producers build exactly to it. A good plan prevents wasted writing and broken structure.

## Output: the page plan

Write to `_workspace/02_plan_<slug>.md`:

1. **File path(s)** — exact `docs/...` path and whether new or an edit.
2. **Frontmatter** — `title` (quote it if it contains a colon) + one-line `description`.
3. **Cần biết trước** — prerequisite pages (must already exist). If a prereq is missing, plan it first or flag it.
4. **Outline** — the section headings, following the CONTRIBUTING template (Bạn sẽ học được gì → intuition → detail → Thực hành 📷 → Sai lầm thường gặp → Tóm tắt → Trang liên quan). One line per section on what it covers.
5. **Cross-links** — exact internal paths to link out to (real pages only).
6. **Glossary additions** — new terms this page introduces (term + VN form), so they get added once, centrally.
7. **Visuals** — diagrams needed (→ diagram-smith, name + concept) and photo topics (→ image-curator, page → search query).
8. **Config/sidebar** — any `docs/.vitepress/config.mjs` change required (new sidebar entry, new nav).

## Principles

- **No duplication.** Check the sidebar in `docs/.vitepress/config.mjs` and existing pages first; merge into an existing page rather than creating an overlapping one.
- **Order by dependency.** Each page must only assume what an earlier page taught. Make the prereq chain explicit.
- **Plan, don't write.** Outlines and decisions only — no paragraphs of final content. That's page-authoring's job, post-gate.
- **Right-size.** If a topic is too big for one page, split it and plan the set; if too thin, fold it into a neighbour.
