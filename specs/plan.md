# Plan

What we're building. The lead turns this into tasks; the brief (`docs/design-brief.md`) says how it looks.

## Goal
A portfolio site in `site/` (Astro, static) built from the owner's references.

## Pages and sections (Tentative until the owner confirms)
1. **Home:** intro (name, one-line role), selected work, short about, contact.
2. **Project page:** one per project, from a content file: title, summary, role, images, links.
3. **About:** longer bio, skills or tools, experience.
4. **Contact:** email and social links (no form until decided).

## Steps, in order
1. **References:** the owner adds links and images to `references/`.
2. **Brief:** design-research writes `docs/design-brief.md` and `docs/STYLE_GUIDE.md`.
3. **Foundations:** tokens and fonts from the style guide, base layout, header, footer, theme toggle.
4. **Home sections**, one task each.
5. **Project content model** (Astro content collection) and project page.
6. **About and contact.**
7. **Polish:** motion, metadata (title, description, social preview image), 404 page, performance pass.

## Must stay true
- Content lives in data files (`site/src/content/`), not hard-coded in components, so the owner can
  edit text without touching layout.
- Unknown content is a visible placeholder, never invented.
- Light and dark mode, 390px and up, keyboard accessible.

## Still to decide (owner only; agents use the default and mark it Tentative)
- Owner's name, role line, bio, projects, contact links. Default: `[placeholders]`.
- Pages: single long page or multiple pages? Default: Home with sections + project pages.
- Contact form or email link only? Default: email link only.
- Hosting and domain. Default: not needed yet.
