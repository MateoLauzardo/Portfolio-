# Tasks

Kept by the lead. One task = one branch `task/<id>-<slug>` = one review. Smallest and safest first.
Status: `open` → `claimed` → `review` → `changes` / `approved` → `merged`.

| ID | Task | Follows | Status | Who | Review |
|---|---|---|---|---|---|
| T0 | Design brief and style guide from `references/` | references/ | done (docs on main) | design-research | |
| T1 | XP desktop portfolio v1: login, desktop, windows, taskbar, Start menu, phone layout, résumé content | docs/design-brief.md | approved (0cc57a6), waiting for owner merge | setup session as ui-coder | specs/reviews/T1.md |
| T2 | Visual polish to match ref-01: original XP assets (Bliss, logo, flag, start button, icons, Tahoma 8px font), glossy title bars and buttons, bevels, taskbar and tray shine, login glow | references/xp-assets/, ref-01 live-*.png | open (after T1 merges) | ui-coder | |

## Task details
### T0: Design brief and style guide
- **Build:** `references/notes.md`, `docs/design-brief.md`, `docs/STYLE_GUIDE.md`.
- **Done when:** every reference is captured and described, every brief choice cites a reference,
  the inbox has an "approve the brief" item with its default.

### T1: XP desktop portfolio v1
- **Build:** everything in the design brief's "Pages and sections", content from `site/src/data/profile.ts` (résumé only).
- **Files:** `site/src/**`, `site/public/resume.pdf`.
- **Done when:** `npm run check` passes; screenshots light/dark at 1440/768/390 show no sideways scroll or cut-off text;
  every window opens from icons, Start menu and hash links; keyboard works; reviewer approves.
- One large task by exception (owner asked for the whole look at once); later changes go back to small tasks.

### T2: Visual polish to match ref-01
- **Build:** copy the files from `references/xp-assets/` into `site/public/xp/` and use them (see its README for which goes where):
  Bliss wallpaper, Windows XP logo on login, start button image, flag, all system icons, Tahoma 8px font.
  Then match ref-01's surface detail: glossy title bar with top highlight and lighter left edge, rounded glassy
  min/max/close buttons, window frame bevel, pill-shaped buttons, taskbar top highlight, start-menu and tray shading,
  login glows and textured divider.
- **Compare:** side by side with `references/captures/ref-01/live-*.png` at 1440 and 390px.
- **Keep:** content, behaviour, keyboard and focus handling from T1; light and dark themes; tokens only.
- **Done when:** screenshots read as the same OS look as ref-01; `npm run check` passes; reviewer approves.
- Owner feedback 2026-12-18: v1 looks "clunky and untextured" next to the original.
- From the T1 review (note 9): opening a window on page load or by mouse login draws the orange focus ring
  around the whole content pane. Only move focus into a window for keyboard opens, or use a subtle inset ring.
