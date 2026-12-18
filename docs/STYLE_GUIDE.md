# Style guide

Written by design-research from ref-01 (`references/notes.md`); applied in `site/src/styles/tokens.css`.
Components use tokens only: no raw hex values or pixel font sizes outside `tokens.css`. Exception: the
SVG icons in `site/src/components/Icon.astro` carry their own artwork colours.

## Tokens
| Token | Light | Dark | From |
|---|---|---|---|
| `--xp-face` (menus, toolbars, status, beige buttons) | #ece9d8 | #2b2b2b | ref-01 |
| `--xp-face-text` | #000000 | #e8e8e8 | |
| `--xp-content` (window content) | #ffffff | #1e1e1e | |
| `--xp-content-text` | #000000 | #e8e8e8 | |
| `--xp-muted` | #555555 | #a8a8a8 | ref-01 #555 |
| `--xp-link` (links, headings in panes) | #0033a0 | #8fb4ff | ref-01 #002d96 / #003399 |
| `--xp-title-1/2/3` (title bar gradient) | #0058ee / #2574e0 / #0050d8 | same | ref-01 (middle darkened from #3a93ff for contrast) |
| `--xp-title-inactive` | #7a96df | same | ref-01 |
| `--xp-pane-1/2` (task pane gradient) | #7ba2e7 / #6375d6 | #2d3a63 / #222b4a | ref-01 |
| `--xp-pane-box` / `--xp-pane-head` | #ffffff / #c6d3f7 | #1e1e1e / #33426e | ref-01 |
| `--xp-select` (selected row) | #e3efff | #263552 | ref-01 rgb(227,239,255) |
| `--xp-border` | #919b9c | #555555 | |
| `--xp-primary-1/2` (primary button) | #2574e0 / #0b57d0 | same | ref-01 Explore Projects (top darkened for contrast) |
| `--xp-taskbar-1/2` | #3168d5 / #1941a5 | same | ref-01 |
| `--xp-start-1/2` | #3c9a3c / #2a7d2a | same | ref-01 |
| `--xp-tray` | #0f8ae8 | same | ref-01 |
| `--login-bg` / `--login-band` | #4169d2 / #00309c | #2c3f7a / #0a1a4d | ref-01 live-1 |
| `--login-accent` (bottom bar top line) | #f28c28 | same | ref-01 |
| `--sky-1/2`, `--hill-1/2` (wallpaper) | #2b6fd8 / #9ac6f5, #6cb33e / #2f7d1d | #0b1633 / #2a3c6b, #1f3d1a / #0e2410 | drawn |

Contrast (AA, calculated 2026-12-18): #000 on #fff 21:1, on #ece9d8 17.2:1; #0033a0 on #fff 10.6:1,
on #c6d3f7 7.1:1; white on title blues #0058ee 5.8:1 and #2574e0 4.5:1; white on primary #2574e0 4.5:1,
#0b57d0 6.4:1; white on login #4169d2 5.0:1; white "start" (large bold) on #3c9a3c 3.6:1; #555 on #fff
7.5:1. Dark: #e8e8e8 on #1e1e1e 13.6:1, on #2b2b2b 11.6:1; #8fb4ff on #1e1e1e 8.1:1, on #33426e 4.7:1;
#a8a8a8 on #1e1e1e 7.0:1. Inactive title bars are exempt (inactive UI).

## Type
- `--font-ui`: Tahoma, "Segoe UI", Verdana, sans-serif. `--font-brand`: "Trebuchet MS", Tahoma, sans-serif.
- Scale: `--fs-xs` 10px, `--fs-sm` 11px (base), `--fs-md` 12px, `--fs-lg` 13px, `--fs-xl` 17px, `--fs-2xl` 24px, `--fs-login` 26px.
  (Pixel sizes are part of the XP look; defined once here as tokens.)

## Components
- **Window:** 3px blue frame, title bar 30px, rounded top 8px; title buttons 21px squares; menu bar 22px;
  toolbar with Back/Forward/Up + Address; body = task pane (240px) + content; status bar 22px.
- **Buttons:** primary = blue gradient, white bold text; secondary = beige with grey border, 3px radius.
  One primary button per window.
- **Task pane box:** white, 3px radius, header row in `--xp-pane-head` with bold `--xp-link` text.
- **List row (projects, experience):** 32px icon, bold title, summary, grey meta line; selected = blue border + `--xp-select`.
- **Chip (skills):** beige button style, 11px.
- **Desktop icon:** 48px glyph, 11px white label with dark text shadow; focus/selected = blue label background.
- **Taskbar:** 40px; start button; window buttons 160px max; tray with clock.

## Rules that always apply
- Light and dark mode; 390px and up; no sideways scroll. Under 700px: active window maximised above the taskbar.
- Every icon, window button and list row is a real `<button>` or `<a>`; visible focus; keyboard: Enter opens, Esc closes the Start menu.
- Motion off under `prefers-reduced-motion`.
- Content comes from `site/src/data/profile.ts` (résumé only).
