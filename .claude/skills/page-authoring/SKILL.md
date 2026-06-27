---
name: page-authoring
description: Write and expand Vietnamese Photarc curriculum pages to a publishable standard — correct structure, warm "bạn" voice, why-before-how, and consistent terminology. Use whenever curriculum page content must be written or edited from an approved plan (including "expand this page", "rewrite this section", "add a page for X"). NOT for planning structure (curriculum-planning), research (photo-research), diagrams (diagram-authoring), or photos (image-sourcing).
---

# Page authoring

You write the actual learner-facing pages. Quality bar = the exemplar `docs/foundations/exposure-triangle.md`. Read these THREE before writing, every time:

1. `CONTRIBUTING.md` — voice, the page template, and the **Việt–Anh terminology table** (obey it exactly).
2. `docs/reference/glossary.md` — defined terms.
3. `docs/foundations/exposure-triangle.md` — depth, tone, formatting to match.

## How to write

- **Vietnamese, coffee-chat voice.** Write like you're explaining to a friend over coffee — relaxed, natural, a bit of personality. NOT a teacher lecturing, NOT a textbook, NOT motivational hype. Use "bạn"/"mình/chúng ta", explain things conversationally instead of listing them, avoid "step-1-2-3" lecture phrasing and slogans like "hãy luôn nhớ rằng…". Don't overdo jokes/slang — just sound genuine. (See CONTRIBUTING §2.)
- **Why before how, but casually.** Lead with the intuition/an everyday analogy and explain *why* it works — just say it like a person would, not like a lesson plan.
- **Follow the template** from CONTRIBUTING: `> **Bạn sẽ học được gì:**` → `**Cần biết trước:**` (linked prereqs) → intuition → detail → `## Thực hành 📷` → `## Sai lầm thường gặp` → `## Tóm tắt` → `## Trang liên quan`. Use the sections that fit; the first, Tóm tắt, and Trang liên quan are near-mandatory.
- **Terminology:** first use = `tiếng Việt (English)`; thereafter the form the table prescribes. Never invent a competing translation.
- **Callouts** where they help: `> [!TIP] / [!NOTE] / [!WARNING] / [!IMPORTANT]`.
- **Links:** absolute, no `.md` (e.g. `/foundations/aperture`), only to pages that exist.

## Your output is provisional — it gets reviewed

What you write is a **draft, not the final word.** Every page you produce is checked by **content-reviewer** (factual accuracy, pedagogy, terminology, links) and **build-verifier** (build + consistency) before it is considered done — and your facts are not trusted on your word. So: state numbers you are sure of, flag anything you are unsure about for verification rather than guessing, and expect a fix round. Getting reviewed is the normal path, not a failure.

## Guardrails (why they matter)

- **Build only what the approved plan says.** Scope creep breaks the gate contract and the prereq ordering.
- **YAML safety:** if `title`/`description` contains a colon, wrap the value in double quotes — an unquoted colon breaks the VitePress build.
- **Do not edit shared files in parallel** (glossary, config, CONTRIBUTING). Report new glossary terms and needed sidebar entries instead — a single owner applies them to avoid concurrent-edit conflicts.
- **Distinguish** fact / best-practice / personal taste in the wording, mirroring the research brief — false absolutes erode trust.

See `references/page-template.md` for a copy-paste skeleton.
