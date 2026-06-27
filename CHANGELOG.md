# Changelog

All notable changes to Photarc are recorded here.
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versioning follows [SemVer](https://semver.org/).

## [Unreleased]

### Added
- The full curriculum (~65 pages, in Vietnamese): Getting Started, Foundations, Gear, Composition & Light, Shooting, Genres, Post-processing, Practice, plus a Reference section (glossary, cheat sheets, resources, FAQ, photo credits).
- i18n: Vietnamese default at `/`, English reserved at `/en/` (to be added later).
- 10 original SVG concept diagrams (exposure triangle, depth of field, light path, Kelvin scale, histogram, rule-of-thirds grid, focal length…) — CC BY-SA 4.0.
- 23 freely-licensed example photos from Wikimedia Commons (self-hosted) + a [credits page](/reference/credits).
- Local search, full sidebar, prev/next navigation.
- Content-authoring "harness" in `.claude/` (8 agents + skills + the `photarc-curriculum` orchestrator) with a plan-approval gate and a mandatory verification step.
- Deployment prep: a manual-trigger GitHub Pages workflow (`.github/workflows/deploy.yml`) and an env-driven `base` — **not published yet**.
- Interactive features (pure front-end, no server): an **exposure simulator** (drag aperture/shutter/ISO to see the image change), an **example showcase** filterable by concept (`/showcase/`), per-lesson **progress tracking** (stored in the browser), and an end-of-lesson **self-check** block.

### Changed
- Rewrote every lesson into a **conversational "coffee-chat" voice**, dropping the lecture/textbook tone.
- Simplified photo credits: the author's name links straight to the original; the full license lives on the credits page.

### Fixed
- Corrected facts found during review: raising ISO makes the image **brighter**; f/16–f/22 **creates** sunstars; RAW holds **16–64×** the tonal levels of an 8-bit JPEG; perspective "compression" is driven by **distance**; a polarizer is strongest at **~90°** to the sun; fast insect wings need **~1/2000s**; bokeh is the *quality* of the blur; Instagram landscape ratio **1.91:1**; print example **A3**; Greek root **graphē**; running-kids shutter **1/500**; tungsten white balance **~3200K**.
- Cleaned up garbled (Korean) characters on a few pages; quoted frontmatter `title` values containing a colon.

---

> On the first release, move the items under **[Unreleased]** into a dated version section, e.g. `## [0.1.0] — 2026-07-01`.
