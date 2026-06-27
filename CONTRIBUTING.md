# Photarc writing standards

This document keeps the whole curriculum **consistent in voice and terminology**.
Read it before writing or editing any page.

> Language rule: the curriculum **content shown to readers is Vietnamese**; everything
> else (this doc, code comments, commit/PR text, file names) is **English**.

---

## 1. Teaching principles

- **Explain "why" before "how".** Learners need the reason before the steps.
- **Build from first principles.** Don't assume the reader knows anything.
- **Intuition first, details second.** Give an easy mental picture before the numbers.
- **Introduce terms when needed** and link to the [glossary](/reference/glossary).
- **Separate clearly**: fact / best practice / opinion / personal taste.
- **Talk about trade-offs**; avoid "absolute rules".
- Avoid myths and unsupported advice.

## 2. Voice — like chatting with a friend over coffee

Write as if you're **talking with a friend over coffee** — not lecturing, not standing at a whiteboard. The reader should feel they're hearing it from someone knowledgeable, not being instructed by a teacher. The examples below stay in Vietnamese because they show the target voice.

**Do:**
- Address the reader as "bạn"; use "mình/chúng ta"; keep it natural, relaxed, warm, genuine.
- **Explain** things conversationally instead of listing them textbook-style — e.g. "ờ thì nó hoạt động thế này…".
- Everyday wording with some personality; concrete, relatable examples (chụp con mèo trong phòng khách, chụp hoàng hôn ngoài biển…).
- Light questions and a familiar tone ("bạn để ý chưa?", "nghe hơi lạ ha, nhưng mà…").

**Avoid:**
- A lecturing/preachy tone ("hãy luôn nhớ rằng…", "điều quan trọng nhất là…").
- Textbook phrasing, corporate jargon, clichés, or dry "step-1-2-3" command style.
- Overdoing jokes or slang. Personality is good, but don't force it — aim for natural.

> Keep English terms where they're more common in the field (see the table below) — only the *way you talk about* them is casual and everyday.

## 3. Standard page structure

Each content page should have frontmatter and follow this skeleton (section headings stay Vietnamese — they render to the reader):

```markdown
---
title: Page title
description: One short sentence for SEO and previews.
---

# Page title

> **Bạn sẽ học được gì:** 1–2 sentences on what the reader gets.

**Cần biết trước:** links to prerequisite pages (if any).

## Trực giác / Vì sao điều này quan trọng
...explain in everyday language, with an example...

## (Chi tiết — one or more sections)
...go deeper, with numbers and tables where useful...

## Thực hành 📷
...1–3 hands-on exercises doable right away...

## Sai lầm thường gặp
...

## Tóm tắt
- Bullet the core takeaways.

## Trang liên quan
- [Page title](/path)
```

Not every section is required — pick what fits. But **"Bạn sẽ học được gì"**, **"Tóm tắt"**, and **"Trang liên quan"** should appear on most pages. (Casual heading variants like "Vài chỗ hay vấp", "Tóm lại", "Đọc tiếp", "Thử tay một chút 📷" are fine and encouraged.)

## 4. Formatting

- Use VitePress callouts where useful: `> [!TIP]`, `> [!NOTE]`, `> [!WARNING]`, `> [!IMPORTANT]`.
- Tables for comparisons; lists for steps.
- Bold a term on its **first appearance**.
- Internal links use absolute paths without the `.md` extension, e.g. `/foundations/aperture`.

## 5. Terminology table (English → Vietnamese)

Use consistently across the curriculum. On first mention, write **Vietnamese (English)**; afterwards use whichever form is more familiar.

| English | Use in Photarc |
|---|---|
| Exposure | phơi sáng |
| Exposure triangle | tam giác phơi sáng |
| Aperture | khẩu độ |
| f-number / f-stop | khẩu độ f, trị số f |
| Shutter speed | tốc độ màn trập |
| Shutter | màn trập |
| ISO | ISO (keep as is) |
| Noise | nhiễu |
| Grain | hạt (film) |
| Metering | đo sáng |
| Stop (1 stop) | stop (keep; doubles/halves the light) |
| Depth of field (DoF) | độ sâu trường ảnh |
| Focus | lấy nét |
| Autofocus (AF) | lấy nét tự động (AF) |
| Manual focus | lấy nét tay |
| Focal length | tiêu cự |
| Lens | ống kính |
| Prime lens | ống kính một tiêu cự (prime) |
| Zoom lens | ống kính zoom |
| Wide-angle | góc rộng |
| Telephoto | tele |
| Sensor | cảm biến |
| Full-frame | full-frame (cảm biến toàn khung) |
| Crop sensor / APS-C | cảm biến crop / APS-C |
| Crop factor | hệ số crop (crop factor) |
| White balance | cân bằng trắng |
| Color temperature | nhiệt độ màu |
| Histogram | biểu đồ histogram |
| Highlights / Shadows | vùng sáng / vùng tối |
| Dynamic range | dải tương phản động (dynamic range) |
| Bokeh | bokeh (vùng mờ hậu cảnh) |
| Composition | bố cục |
| Rule of thirds | quy tắc một phần ba |
| Leading lines | đường dẫn |
| Framing | khung trong khung |
| Golden hour | giờ vàng |
| Blue hour | giờ xanh |
| RAW / JPEG | RAW / JPEG (keep as is) |
| Post-processing / Editing | hậu kỳ / chỉnh sửa |
| Color grading | chỉnh tông màu (color grading) |
| Retouch | chỉnh sửa chi tiết (retouch) |
| Mirrorless | máy không gương lật (mirrorless) |
| DSLR | DSLR (keep as is) |
| Viewfinder | ống ngắm |
| Tripod | chân máy (tripod) |
| Shutter button | nút chụp |
| Frame / Shot | khung hình / bức ảnh |

> When a term isn't in the table, prefer the form most common in the Vietnamese photography community, and **add it to this table** so later pages follow it.

## 6. Technical workflow

- Build with Bun: `bun run build` must be green (no dead links) before anything is considered done.
- Every sidebar link in `docs/.vitepress/config.mjs` must point to a real file.
- **Code comments are in English** (config, Vue components, scripts, workflows). Only reader-facing content and on-screen strings are Vietnamese — comments are for developers.
- **Commit messages** follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`…) — imperative, lowercase subject, no trailing period. **No `Co-Authored-By:` trailer.**
- **Deploy**: pushing to `main` auto-publishes to GitHub Pages via `.github/workflows/deploy.yml`. Site: `https://hong4rc.github.io/photarc/` (project base `/photarc/`).
