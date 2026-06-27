---
name: content-review
description: Review produced Photarc pages for factual accuracy, pedagogy (why-before-how, prerequisites), style + terminology consistency against CONTRIBUTING and the glossary, and cross-link integrity. Use right after a page is written or edited, and on "review this page / check consistency / is this correct?". Reports issues; does not fix them. NOT for the deterministic build/link compile (build-verify) or for writing fixes (page-authoring).
---

# Content review

Review is **cross-comparison**, not spell-check. The value is catching where a page disagrees with the shared sources or with the pages it links to. Review **incrementally** — each page as it lands.

## The boundary checks (the high-value part)

For each page, open it **alongside** its references and compare:

1. **Page ↔ terminology table & glossary** — every photography term matches the form in `CONTRIBUTING.md`; new terms the page introduces exist in `docs/reference/glossary.md` (or are flagged for addition).
2. **Page ↔ linked pages** — every internal link target exists; the claim made matches what the target teaches (no contradiction between two pages).
3. **Page ↔ research brief** — numbers and facts match the brief; nothing dubious slipped in. Route doubtful facts to photo-researcher.

## The single-page checks

- **Image ↔ caption (VIEW the image):** for every embedded photo, **Read the image file** (it renders visually) and confirm the caption, alt text, and surrounding claim actually match what's in the photo. A caption describing something not in the image (e.g. "a person on the sand" when it's a stone) is a **Blocker**. Don't judge images from filenames or captions alone.
- **Pedagogy:** why-before-how present; prerequisites declared; intuition precedes numbers.
- **Template:** `Bạn sẽ học được gì`, intuition, `Thực hành 📷`, `Tóm tắt`, `Trang liên quan` present and meaningful.
- **Voice:** Vietnamese, "bạn", warm, no condescension; fact vs opinion distinguished.
- **Formatting:** callouts used where useful; tables for comparisons.

## Output

Write `_workspace/04_review_<slug>.md` — issues grouped **Blocker / Should-fix / Nit**, each with `file:line`, the rule violated, and the owner (page-writer for structure/terminology, photo-researcher for facts, image-curator/diagram-smith for visuals). Be specific enough to fix without re-reading the whole page.

## Principles

- **Trust nothing — verify.** The writer can be confidently wrong, so the page's existence is not evidence it is correct. Treat every factual claim and every number as unproven until you check it against established photography fact and the rest of the curriculum. Anything you cannot confirm from your own knowledge → escalate to **photo-researcher** for source-backed verification; mark it `Đáng ngờ`, never let it pass as fact. This is the whole point of the review leg: produced content is a draft, not truth.
- **Report, don't fix** — separation keeps the producer accountable and the review honest.
- **Prioritize** — a real factual error outranks a stylistic nit; say so.
- **Confirm before re-raising** — on re-review, verify prior issues are resolved first.
