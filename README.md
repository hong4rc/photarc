# Photarc

> A free, self-paced photography curriculum — from zero to advanced hobbyist.
> Learn to **understand**, not to memorize settings.

Photarc is a Markdown-first documentation site built with [VitePress](https://vitepress.dev).
The default language is **Vietnamese** (`/`); English is reserved at `/en/` and will be added later.

> The reader-facing content is in Vietnamese; the repo's docs, code, and comments are in English.

## Run locally (with Bun)

```bash
bun install        # install dependencies
bun run dev        # preview server at http://localhost:5173
bun run build      # build the static site into docs/.vitepress/dist
bun run preview    # preview the built site
```

> This project uses **Bun** as the package manager and script runner. No npm/yarn needed.

## Directory structure

```
docs/
├── .vitepress/config.mjs   # site config + i18n + sidebar (canonical table of contents)
├── index.md                # home page (Vietnamese)
├── start/                  # 0 · Getting Started
├── foundations/            # 1 · Foundations
├── gear/                   # 2 · Gear
├── composition/            # 3 · Composition & Light
├── shooting/               # 4 · Shooting
├── genres/                 # 5 · Genres
├── post-processing/        # 6 · Post-processing
├── practice/               # 7 · Practice
├── showcase/               # Example showcase (gallery + external resources)
├── reference/              # Reference (glossary, cheat sheets, resources, FAQ, credits)
└── en/                     # English (added later)
```

## Contributing & writing standards

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the page structure, voice, and the **Vietnamese terminology table** — the key to keeping the whole curriculum consistent. Change history lives in [CHANGELOG.md](./CHANGELOG.md).

## License

Content is released under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
You're free to share and adapt it, as long as you credit the source and keep the same license.
Example photos keep their original licenses — see the credits page.
