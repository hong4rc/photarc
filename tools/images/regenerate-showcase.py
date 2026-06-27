#!/usr/bin/env python3
"""Regenerate served showcase WebP images from full-res originals.

Pipeline: for each showcase card, fetch the full-resolution original from
Wikimedia Commons into image-originals/showcase/ (git-ignored; cached, only
downloaded if missing), then encode a single clean WebP at 1000px / q78 into
docs/public/images/showcase/. One encode from the true original = small files
at good quality (no generational loss from re-compressing).

Requires: cwebp (brew install webp).
Run from the project root:  python3 tools/images/regenerate-showcase.py
"""
import json
import os
import pathlib
import subprocess
import time
import urllib.parse
import urllib.request

UA = "PhotarcBot/0.1 (educational; hong4rc@gmail.com)"
CWEBP = "/opt/homebrew/bin/cwebp"
WIDTH = 1000
QUALITY = 78

ROOT = pathlib.Path(__file__).resolve().parents[2]
SHOWCASE = ROOT / "docs/.vitepress/theme/data/showcase.json"
ORIG_DIR = ROOT / "image-originals/showcase"
SERVE_DIR = ROOT / "docs/public/images/showcase"


def original_url(title):
    q = urllib.parse.urlencode({
        "action": "query", "format": "json", "prop": "imageinfo",
        "iiprop": "url", "titles": title})
    req = urllib.request.Request(
        "https://commons.wikimedia.org/w/api.php?" + q, headers={"User-Agent": UA})
    data = json.load(urllib.request.urlopen(req, timeout=30))
    for pg in data.get("query", {}).get("pages", {}).values():
        return (pg.get("imageinfo") or [{}])[0].get("url")
    return None


def main():
    ORIG_DIR.mkdir(parents=True, exist_ok=True)
    cards = json.loads(SHOWCASE.read_text(encoding="utf-8"))
    done = 0
    for c in cards:
        if "/images/showcase/" not in c["img"]:
            continue  # cards reusing /images/photos/ lesson heroes are left alone
        base = os.path.basename(c["img"]).rsplit(".", 1)[0]
        title = "File:" + urllib.parse.unquote(c["source"].split("/wiki/File:")[1])

        # 1) cache the full-res original (only if missing)
        existing = list(ORIG_DIR.glob(base + ".*"))
        if existing:
            orig = existing[0]
        else:
            url = original_url(title)
            ext = url.rsplit(".", 1)[-1].lower()
            if ext not in ("jpg", "jpeg", "png", "tif", "tiff", "webp"):
                ext = "jpg"
            orig = ORIG_DIR / f"{base}.{ext}"
            orig.write_bytes(urllib.request.urlopen(
                urllib.request.Request(url, headers={"User-Agent": UA}), timeout=120).read())
            time.sleep(0.1)

        # 2) one clean WebP encode from the original
        subprocess.run([CWEBP, "-quiet", "-q", str(QUALITY), "-resize", str(WIDTH), "0",
                        str(orig), "-o", str(SERVE_DIR / f"{base}.webp")], check=True)
        done += 1
    print(f"regenerated {done} showcase WebP from originals "
          f"(width {WIDTH}px, q{QUALITY})")


if __name__ == "__main__":
    main()
