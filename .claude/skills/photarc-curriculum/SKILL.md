---
name: photarc-curriculum
description: Orchestrate the Photarc photography-curriculum team to research, plan, write, illustrate, review, and verify learner pages. Use for ANY Photarc content work — "add a page/section on X", "expand/rewrite this page", "add images/diagrams", "review/verify the site", "audit the content", "fact-check / is this correct?", "check image rights / can I use this image / license audit", "translate to English", and follow-ups like "run again", "redo just the X part", "improve the result based on last time". Routes through a mandatory plan-approval GATE before any file is written, and a mandatory review+build gate before anything is considered done — produced content is never trusted unverified. NOT for one-off questions answerable directly, or for non-Photarc repos.
---

# Photarc curriculum orchestrator

Coordinates eight specialists to produce trustworthy, consistent, buildable Vietnamese photography pages. **Core rule: never produce first.** Research and a human-approved plan come before any file write (the harness edits real files — an unreviewed page is hard to unwind cleanly).

## Agents & models (set `model` explicitly on every Agent call)

| Agent | Role | Model | Phase |
|---|---|---|---|
| photo-researcher | facts + sources (read-only) | opus | Investigate |
| curriculum-architect | page plan = the gate artifact | opus | Plan |
| page-writer | write/expand VN pages | opus | Produce |
| diagram-smith | original SVG diagrams | sonnet | Produce |
| image-curator | CC photos + credits | sonnet | Produce |
| content-reviewer | accuracy/pedagogy/consistency QA | opus | Verify |
| rights-auditor | image/license/rights compliance | opus | Verify |
| build-verifier | `bun run build` + consistency checks | haiku | Verify |
| en-translator | English mirror (on-demand only) | opus | Optional |

## Flow: Investigate → Plan → **GATE** → Produce ⇄ Verify

```
photo-researcher ─▶ curriculum-architect ─▶ [HUMAN GATE: approve plan]
                                                      │ approved
            ┌─────────────────────────────────────────┘
            ▼ (parallel producers)
   page-writer + diagram-smith + image-curator
            ▼ (incremental)
   content-reviewer + build-verifier ──▶ fixes loop until green ──▶ report + feedback
```

## Phase 0 — Context check (initial / follow-up / partial)

Before anything, decide the run type:
- `_workspace/` absent → **initial run**.
- `_workspace/` present + user asks to redo a part ("just the images again", "re-review") → **partial re-run**: re-invoke only those agents, reuse prior `_workspace/` files.
- `_workspace/` present + a genuinely new topic → **new run**: move existing `_workspace/` to `_workspace_prev/`, start fresh.

Create `_workspace/` for intermediate artifacts (filename convention `{phase}_{agent}_{slug}.{ext}`). Only final pages go under `docs/`.

## Phase 1 — Investigate
Spawn **photo-researcher** (opus) with the topic → `_workspace/01_research_<slug>.md`. For a multi-page section, run one researcher per page in parallel (`run_in_background`).

## Phase 2 — Plan
Spawn **curriculum-architect** (opus) with the brief → `_workspace/02_plan_<slug>.md` (paths, outline, prereqs, cross-links, glossary additions, visuals list, config changes).

## Phase 3 — GATE (mandatory, human)
Present the plan to the user and **stop for approval**. Summarize: what pages, where they sit in the curriculum, prereqs, visuals, and any sidebar/config change. Proceed only on explicit approval; fold edits back into the plan and re-confirm if changed. **Never skip this gate**, even for "small" edits — it is the one cheap checkpoint before irreversible writes.

## Phase 4 — Produce (parallel, post-gate)
Per the approved plan, in parallel:
- **page-writer** (opus) → writes the page(s).
- **diagram-smith** (sonnet) → SVG diagrams + embeds.
- **image-curator** (sonnet) → CC photos + embeds + credits rows.

Producers coordinate on embed placement (insert visuals after the `**Cần biết trước:**` line) to avoid clobbering the same lines. **Shared-file edits (glossary, `config.mjs`, CONTRIBUTING) are applied by the orchestrator (or a single agent), never by parallel agents** — collect new glossary terms / sidebar entries from the producers and apply once.

## Phase 5 — Verify (incremental) ⇄ fix
As each page lands:
- **content-reviewer** (opus) → `_workspace/04_review_<slug>.md` (Blocker/Should-fix/Nit + owner).
- **rights-auditor** (opus) — **whenever images were added/changed** → confirm each is license-compatible (CC0/PD/CC BY/CC BY-SA, never NC/ND) and fully attributed (TASL) inline + in `credits.md` → `_workspace/06_rights_<run>.md`.
- **build-verifier** (haiku) → `bun run build` + `check_consistency.py` → `_workspace/05_build_<run>.md`.

Route failures to the owning agent, fix, re-verify. Loop until the build is green and no Blockers remain. Then update the glossary/sidebar (orchestrator), run build-verifier once more.

### Definition of Done — never trust the producer
A page is **not done** until BOTH gates pass; producer output is treated as a *draft*, never as truth:
1. **content-reviewer** has reviewed it and reports **no Blocker** (factual accuracy + pedagogy + terminology + cross-links).
2. **build-verifier** is **green** (`bun run build` + `check_consistency.py`).

This Verify step is **mandatory and non-skippable** — do not declare success on the writer's word alone, even for a one-line edit. The writer can be confidently wrong; the reviewer and the build are the check.

**Fact-check mandate (don't trust numbers):** every figure or factual claim a producer writes must be *verified*, not assumed. content-reviewer cross-checks each number against established photography fact and the rest of the curriculum; anything it cannot confirm it escalates to **photo-researcher** for source-backed verification (web). Mark unconfirmed claims rather than shipping them as fact.

## Audit mode (review-only, no producing)
Triggered by "review/audit the site", "fact-check the content", "is the data correct?", "check everything". This is a **Verify-only run — no GATE, no producers** (it writes nothing):
1. Enumerate the pages in scope (a section, or all of `docs/**/*.md`).
2. **Fan out content-reviewer** (opus) in parallel, one agent per page-group (≈5–12 pages each), each focused on **factual correctness first** (wrong numbers/claims), then pedagogy/terminology/links. They report `file:line + error + correction + severity (Sai/Đáng ngờ/Nhỏ)`; they edit nothing.
3. Run **build-verifier** once for structural integrity, and **rights-auditor** once over all images (license compatibility + attribution completeness).
4. Escalate any dubious numbers to **photo-researcher** for source verification.
5. Synthesize one findings report grouped by severity and owner, and **present it to the user as a GATE** — apply fixes only after approval, then via the normal Produce→Verify loop.

Use this whenever the user doubts the content or before a release. It is the systematic version of "don't just trust what was written."

## Optional — English
Only on explicit request: spawn **en-translator** (opus) per approved VN page → `docs/en/...`; wire new `en` nav entries into `config.mjs`.

## Execution mode

**Default = Agent Team** (`TeamCreate` + `TaskCreate` + `SendMessage`): producers and reviewers self-coordinate (writer ↔ diagram-smith on placement; reviewer → writer on fixes). Team size 3–5 per run (e.g. Produce+Verify = writer, diagram-smith, image-curator, reviewer, build-verifier).

**Fallback = Subagent mode** (if `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` is unset / team tools unavailable): call each agent with the `Agent` tool, parallelize producers with `run_in_background: true`, pass data via `_workspace/` files and return values, and the orchestrator integrates. The design is identical — only the coordination channel changes.

## Data-passing
File-based (`_workspace/` for intermediates, `docs/` for finals) + task-based (TaskCreate dependencies) + message-based (SendMessage) in team mode; return-value + file-based in subagent mode. Preserve `_workspace/` for audit.

## Error handling
- An agent fails → retry once; if it fails again, proceed without it and **note the omission in the final report** (don't silently drop).
- Conflicting facts → keep both, annotate the source; route to photo-researcher to adjudicate — never delete.
- Build red after 2 fix rounds on the same error → stop and surface it to the user with the exact failing file:line rather than thrashing.
- Missing prereq page discovered mid-write → pause that page, flag it; plan the prereq first.

## After the run — feedback (Phase 7)
Ask: "Anything to improve in the pages, or in the team/workflow?" Route feedback: output quality → the agent's skill; role gap → a new/edited agent; ordering → this orchestrator; trigger miss → a skill description. (No change-log file — just make the change.)

## Validate the harness itself
`python3 .claude/skills/photarc-curriculum/scripts/validate_harness.py .claude/` must exit 0 after any change to agents/skills.

## Test Scenarios

**Normal flow** — *"Add a page on flash photography basics."*
1. photo-researcher → brief (flash sync speed, guide number, TTL vs manual, bounce). 2. curriculum-architect → plan (path `docs/foundations/` or new `docs/lighting/`? prereqs: exposure-triangle, light; visuals: a flash-bounce diagram). 3. **GATE** → user approves. 4. page-writer writes; diagram-smith adds the bounce diagram. 5. reviewer + build-verifier → green. 6. orchestrator adds glossary terms + sidebar entry; final build green; report.

**Partial re-run** — *"Just redo the photo on the street page, it's off-topic."*
→ Phase 0 detects `_workspace/`; re-invoke only image-curator with a better query; build-verifier confirms; no re-plan.

**Error flow** — build red: `docs/genres/macro.md` links `/foundations/focus-stacking` (nonexistent).
→ build-verifier reports the dead link → orchestrator routes to curriculum-architect (is a new page needed?) or page-writer (fix the link). Retry once; if still red, surface to user with file:line. No produce-first, no silent deletion.
