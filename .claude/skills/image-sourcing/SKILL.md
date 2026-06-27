---
name: image-sourcing
description: Source freely-licensed example photos from Wikimedia Commons, self-host them, embed with caption + credit, and keep the credits page complete. Use whenever a Photarc page needs a real-world example photo or "add an image / illustration / photo" is requested. Strictly license-filtered. NOT for diagrams (diagram-authoring) or for arbitrary web images (copyright risk).
---

# Image sourcing

Photarc is published under CC BY-SA 4.0, so every photo must be **freely licensed and credited**. Source only from **Wikimedia Commons** (stable URLs, machine-readable license + author, no API key needed).

## License filter (hard rule — why: legality)

Accept `LicenseShortName` ∈ **{CC0, Public domain, CC BY 2.0/2.5/3.0/4.0, CC BY-SA 2.0/2.5/3.0/4.0}**.
**Reject** anything containing **NC** (non-commercial), **ND** (no-derivatives), **GFDL-only**, or unknown (`?`). If the top candidate fails, try the next.

## Recipe

```bash
UA="PhotarcBot/0.1 (educational; hong4rc@gmail.com)"   # Wikimedia requires a UA
Q="golden%20hour%20landscape"                            # URL-encoded query
curl -s -A "$UA" "https://commons.wikimedia.org/w/api.php?format=json&action=query&generator=search&gsrnamespace=6&gsrlimit=6&gsrsearch=$Q&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1280" \
 | jq -r '.query.pages[] | [ (.imageinfo[0].extmetadata.LicenseShortName.value // "?"), (.title), (.imageinfo[0].thumburl // .imageinfo[0].url // "?"), (.imageinfo[0].descriptionurl // "?"), ((.imageinfo[0].extmetadata.Artist.value // "?")|gsub("<[^>]*>";"")|gsub("[\\n\\t]";" ")) ] | @tsv'

# pick an on-topic candidate with an allowed license, then:
mkdir -p docs/public/images/photos/<section>
curl -s -A "$UA" -o docs/public/images/photos/<section>/<slug>.jpg "<thumburl>"
file docs/public/images/photos/<section>/<slug>.jpg   # MUST be JPEG/PNG; ls -la → > 20KB
```

If `thumburl` is absent (image < 1280px), use `.imageinfo[0].url`. If the file is PNG, save `.png` and update the markdown extension.

## Embed (after the page's `**Cần biết trước:**` line, else after the intro blockquote)

```markdown
![<mô tả tiếng Việt ngắn>](/images/photos/<section>/<slug>.jpg)

*<Mô tả ngắn>. Ảnh: <Tác giả> ([<LicenseShortName>](<descriptionurl>)) qua Wikimedia Commons.*
```

## Then record it in `docs/reference/credits.md`

Add a row to the matching section table: page | author | license | source link. Inline credit on the page **and** the central credits page are both required for CC BY/BY-SA attribution.

## Principles

- **Look at the image before captioning.** After downloading, **Read the file** (it renders visually) and write the caption/alt from *what you actually see* — never from the Commons title alone. The title can mislead (e.g. a "minimalist beach" file may be a stone on sand, not a person). A caption that describes something not in the photo is the worst error here.
- **Camera EXIF — required for the showcase, preferred elsewhere.** Pull `iiprop=metadata` and read **FNumber, ExposureTime, ISOSpeedRatings, FocalLength**. For a **showcase photo, f · shutter · ISO are mandatory** — if a candidate has no EXIF, skip it and pick another (build-verify fails any showcase card without settings). For lesson hero images EXIF is preferred but not required. (Absence of EXIF isn't proof a file is fake — metadata is often stripped — so always also confirm content by viewing.)
- **On-topic or skip.** A wrong-but-licensed photo is worse than none. Pick clearly-matching files; skip and report if unsure.
- **Self-host always** — never hotlink (breakage + the site CSP blocks external hosts).
- **Originals → WebP pipeline (for the showcase).** Cache the full-res original in `image-originals/` (git-ignored), then serve a single clean **WebP** encoded from it (≈1000px, q78) — small files at good quality, no generational loss. Reuse `tools/images/regenerate-showcase.py`. Lesson hero images may stay JPEG. Keep any served image well under ~400KB.
- **One hero per page** unless asked for more.
