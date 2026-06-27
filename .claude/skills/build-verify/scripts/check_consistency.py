#!/usr/bin/env python3
"""Photarc consistency checks — the deterministic checks the VitePress build does not cover.

Run from the project root:
    python3 .claude/skills/build-verify/scripts/check_consistency.py [docs_dir]

Checks:
  1. Every /images/... reference in docs/**/*.md exists under docs/public/.
  2. Frontmatter title/description with an UNQUOTED colon (breaks YAML / the build).
  3. (Info) image files under docs/public/images not referenced anywhere.

Exit code: 0 = all good, 1 = at least one failure (checks 1 or 2).
"""
import os
import re
import sys

DOCS = sys.argv[1] if len(sys.argv) > 1 else "docs"
PUBLIC = os.path.join(DOCS, "public")

IMG_REF = re.compile(r"/images/[A-Za-z0-9/._\-]+\.(?:svg|png|jpe?g|webp|gif)")
FM_FIELD = re.compile(r"^(title|description):\s*(.+?)\s*$")

failures = []
referenced = set()
md_files = []

for root, _dirs, files in os.walk(DOCS):
    # don't scan the build output or public assets for markdown
    if os.path.sep + ".vitepress" in root or os.path.sep + "public" in root:
        continue
    for fn in files:
        if fn.endswith(".md"):
            md_files.append(os.path.join(root, fn))


def check_frontmatter(path, lines):
    """Flag title/description values containing a colon-space that are not quoted."""
    if not lines or lines[0].strip() != "---":
        return
    for i, line in enumerate(lines[1:], start=2):
        if line.strip() == "---":
            break
        m = FM_FIELD.match(line)
        if not m:
            continue
        value = m.group(2)
        if (value.startswith('"') and value.endswith('"')) or (
            value.startswith("'") and value.endswith("'")
        ):
            continue
        if ": " in value or value.rstrip().endswith(":"):
            failures.append(
                f"{path}:{i}  frontmatter '{m.group(1)}' has an unquoted colon "
                f"— wrap the value in double quotes"
            )


for path in md_files:
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    lines = text.splitlines()
    check_frontmatter(path, lines)
    for m in IMG_REF.finditer(text):
        ref = m.group(0)
        referenced.add(ref)
        disk = os.path.join(PUBLIC, ref.lstrip("/"))
        if not os.path.isfile(disk):
            # report with line number
            ln = text[: m.start()].count("\n") + 1
            failures.append(f"{path}:{ln}  references {ref} but {disk} is missing")

# Showcase data: every card's image must exist AND carry camera settings
# (f · shutter · ISO). A showcase example with no camera data is not allowed.
import json as _json

sc_path = os.path.join(DOCS, ".vitepress", "theme", "data", "showcase.json")
if os.path.isfile(sc_path):
    try:
        with open(sc_path, encoding="utf-8") as fh:
            sc_cards = _json.load(fh)
    except Exception as e:
        failures.append(f"{sc_path}: invalid JSON ({e})")
        sc_cards = []
    for i, card in enumerate(sc_cards):
        img = card.get("img", "")
        referenced.add(img)  # referenced via JSON, not markdown — not an orphan
        if not os.path.isfile(os.path.join(PUBLIC, img.lstrip("/"))):
            failures.append(f"showcase.json[{i}] '{card.get('title', '?')}' image missing: {img}")
        if not str(card.get("settings", "")).strip():
            failures.append(
                f"showcase.json[{i}] '{card.get('title', '?')}' has no camera settings "
                f"(f · shutter · ISO required for a showcase photo)"
            )

# Informational: orphaned image files
orphans = []
img_root = os.path.join(PUBLIC, "images")
if os.path.isdir(img_root):
    for root, _dirs, files in os.walk(img_root):
        for fn in files:
            disk = os.path.join(root, fn)
            ref = "/" + os.path.relpath(disk, PUBLIC).replace(os.path.sep, "/")
            if ref not in referenced:
                orphans.append(ref)

# Duplicate image files (byte-identical content under two paths). On this site
# that's a mistake: the second copy should reuse the existing file (and, for the
# showcase, link to the lesson that already uses it) instead of being downloaded
# again. Catches cases like a showcase photo re-downloaded under a new name.
import hashlib

by_hash = {}
if os.path.isdir(img_root):
    for root, _dirs, files in os.walk(img_root):
        for fn in files:
            disk = os.path.join(root, fn)
            try:
                with open(disk, "rb") as fh:
                    h = hashlib.sha1(fh.read()).hexdigest()
            except OSError:
                continue
            ref = "/" + os.path.relpath(disk, PUBLIC).replace(os.path.sep, "/")
            by_hash.setdefault(h, []).append(ref)
for paths in by_hash.values():
    if len(paths) > 1:
        failures.append("duplicate image (same content): " + " == ".join(sorted(paths)))

print(f"Scanned {len(md_files)} markdown files, {len(referenced)} image references.")
if failures:
    print(f"\n✖ {len(failures)} FAILURE(S):")
    for f in failures:
        print("  -", f)
else:
    print("✓ All image references resolve; no unquoted-colon frontmatter.")

if orphans:
    print(f"\nℹ {len(orphans)} unreferenced image file(s) (not a failure):")
    for o in sorted(orphans):
        print("  -", o)

sys.exit(1 if failures else 0)
