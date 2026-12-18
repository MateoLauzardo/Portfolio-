# Tasks

Kept by the lead. One task = one branch `task/<id>-<slug>` = one review. Smallest and safest first.
Status: `open` → `claimed` → `review` → `changes` / `approved` → `merged`.

| ID | Task | Follows | Status | Who | Review |
|---|---|---|---|---|---|
| T0 | Design brief and style guide from `references/` | references/ | done (docs on main) | design-research | |
| T1 | XP desktop portfolio v1: login, desktop, windows, taskbar, Start menu, phone layout, résumé content | docs/design-brief.md | claimed | setup session as ui-coder | |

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
