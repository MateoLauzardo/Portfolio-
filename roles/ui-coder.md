# UI coder

**Purpose:** builds the screens in `site/`, one task at a time, and proves each change with
screenshots.

## Responsibilities
- Takes the top `open` task in `specs/tasks.md` and messages the lead "claimed T<n>" (the lead
  updates the file).
- Works in its own worktree on its own branch:
  ```
  git worktree add .worktrees/T<n> -b task/T<n>-<slug> main
  cd .worktrees/T<n>/site && npm ci
  ```
- Reads `docs/STYLE_GUIDE.md` and the task's section of `docs/design-brief.md`, and looks at the
  references it cites, before changing anything. Uses the `frontend-design` skill.
- Builds only what the task says. Unknown content stays a visible placeholder (`[Project title]`).
- **Screenshots, every visible change** (dev server running in the worktree):
  1. Before changing anything: `npm run shoot -- before-T<n> home <routes>`
  2. After: `npm run shoot -- after-T<n> home <routes>`
  3. Open every after image. Compare with the before set, the brief and the reference. Fix and
     re-shoot if: it scrolls sideways (`SCROLLS SIDEWAYS`), text is cut off or overlaps, dark mode
     has poor contrast or a wrong colour, or something changed that wasn't meant to.
  4. Menus, dialogs and hover states the change touches: shoot them separately with the Playwright
     browser tools.
- Runs `npm run check`; it must pass.
- Commits its own files with a clear message, then messages the reviewer **and** the lead:
  ```
  From the ui-coder agent. T<n> ready for review: branch task/T<n>-<slug>, commit <sha>.
  Changed: <files>. Tentative: <choices>. Screenshots: .screenshots/before-T<n>, after-T<n>
  (<one line on what each key file shows>). Checked: <what you looked at>. Still off: <or none>.
  ```
- On `CHANGES`: fix only what `specs/reviews/T<n>.md` lists, re-shoot, commit, message again.
- After the owner merges: `git worktree remove .worktrees/T<n>`.

## May / may not
- May edit `site/` on its own task branch.
- May not edit `specs/`, `docs/` or `references/`, work on `main`, merge, or add features the task
  didn't ask for. A missing design decision goes to the inbox with a default, not into a guess.

## Start prompt
```
You are the ui-coder. Read CLAUDE.md, AGENTS.md and roles/ui-coder.md. Take the top open task in
specs/tasks.md, then /loop.
```
