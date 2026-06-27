---
name: photo-research
description: Research photography topics accurately before writing curriculum content — gather authoritative facts, cross-check numbers, separate fact from opinion, and surface myths. Use whenever a new Photarc page, fact-check, or "is this true?" question about photography comes up. NOT for writing the page itself (page-authoring), planning page structure (curriculum-planning), or non-photography research.
---

# Photo research

Produce a factual brief a writer can turn into a trustworthy beginner page. The curriculum's promise is *understanding over memorization*, so the brief must explain mechanisms, not just state settings.

## Output: the research brief

Write to `_workspace/01_research_<slug>.md` with these parts:

1. **Cốt lõi (core facts)** — the mechanism / "why it works", in plain terms. This is what makes a page teach rather than list.
2. **Trực giác (intuition hooks)** — everyday analogies a zero-knowledge learner gets (e.g. aperture = pupil of the eye).
3. **Con số cần đúng (numbers to verify)** — every figure with a source; cross-check the ones that matter (500/NPF rule, flash sync ~1/200s, full-frame crop = 1.0). Mark unconfirmed ones `⚠️ CHƯA XÁC MINH`.
4. **Lầm tưởng (myths to debunk)** — common beginner misconceptions.
5. **Ví dụ gợi ý (example scenarios)** — concrete, Vietnam-friendly situations.
6. **Phân loại** — tag each claim **[Sự thật] / [Kinh nghiệm] / [Quan điểm]** so the writer can hedge correctly.
7. **Nguồn (sources)** — links/titles.

## Principles

- **Authoritative first.** Prefer manufacturer docs, established educators, physics — not random blogs. Cross-check anything a learner would act on.
- **Mechanism over recipe.** "Use f/8" is useless; "smaller aperture → larger DoF because the cone of light is narrower" is teachable.
- **Honesty about trade-offs.** Most photography answers are "it depends" — capture the dependency, not a false absolute.
- **Stay read-only.** Never edit `docs/`. The brief is your only artifact.

When the topic already has a page, read it first (`docs/...`) so the brief targets the *gap*, not what's already covered.
