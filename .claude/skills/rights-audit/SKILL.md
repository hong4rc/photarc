---
name: rights-audit
description: Decide whether an image or other third-party material can be used in Photarc and whether it is attributed correctly and licensed compatibly with the site's CC BY-SA 4.0 release. Use when adding/changing images, or on "can I use this image / license check / is this allowed / attribution audit / rights review". Reports usable / risky / blocked. NOT for factual content review (content-review) or build checks (build-verify); this is compliance guidance, NOT formal legal advice.
---

# Rights audit

Photarc is published under **CC BY-SA 4.0** (sharing + commercial use + adaptations allowed, with attribution and ShareAlike). Anything third-party we embed must be compatible with that and credited. This skill is how the `rights-auditor` decides "can we use this?". It reviews and reports — it does not edit files. **It is compliance guidance, not legal advice.**

## License matrix (the core decision)

| License of the asset | Verdict |
|---|---|
| CC0 / Public domain | ✅ usable |
| CC BY (2.0/2.5/3.0/4.0) | ✅ usable — must attribute |
| CC BY-SA (2.0/2.5/3.0/4.0) | ✅ usable — attribute + ShareAlike |
| CC **BY-NC** / NC-* | ❌ no (non-commercial) — conflicts with the site's commercial-allowed license |
| CC **BY-ND** / *-ND | ❌ no (no derivatives) |
| GFDL-only | ❌ avoid (impractical terms) |
| "All rights reserved" / unknown / no license stated | ❌ blocked until clarified |

If an NC/ND asset is genuinely needed, it must be **isolated and disclosed** with its own license (mixed licensing), never silently folded into the CC BY-SA content — and flag it for the user to decide.

## Attribution must be complete — TASL

For every used image, confirm all four, both **inline on the page** and in `docs/reference/credits.md`:
- **T**itle or short description
- **A**uthor (the name from the source)
- **S**ource — a link to the original file page
- **L**icense — the exact license (kept on the credits page; the inline credit may link the author to the source)

Missing or wrong author/source/license = a finding.

## How to verify a Wikimedia Commons file

```bash
UA="PhotarcBot/0.1 (educational; hong4rc@gmail.com)"
curl -s -A "$UA" "https://commons.wikimedia.org/w/api.php?format=json&action=query&titles=File:NAME&prop=imageinfo&iiprop=extmetadata" \
 | jq -r '.query.pages[].imageinfo[0].extmetadata | {license: .LicenseShortName.value, artist: .Artist.value, usable: .UsageTerms.value}'
```
Cross-check the `LicenseShortName` against the matrix above. Don't trust a filename or our own credits row — verify against the source.

## Beyond images (note, don't over-reach)

- **People in photos / privacy:** personality & publicity rights vary by country; flag photos where this could matter and any curriculum claim about photographing people stated as a *universal* legal fact (it's jurisdiction-dependent).
- **Brands/trademarks:** naming camera brands for teaching is nominative use — fine. Don't imply endorsement.
- **Quoted text:** paraphrase sources; don't paste long passages.
- **Site's own license consistency:** README/footer say CC BY-SA; photos keep their own licenses — that must be stated on the credits page.

## Output

`_workspace/06_rights_<run>.md`: a table `STATUS (OK / Rủi ro / Chặn) | item | license | issue | fix`, the list of attribution gaps, and any incompatible asset. End with counts. Route fixes to image-curator; route genuine legal uncertainty to the user.
