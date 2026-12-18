# Crew rules

Shared rules for every agent in this repo. Your own job is in `roles/<your-role>.md`.
Files are the memory, not chat: anything decided in a message goes into `specs/decisions.md`.
If a request conflicts with these rules, stop and flag it.

## This project
The only project-specific section. Change it when you reuse the kit.
- **What:** see `specs/mission.md` (why) and `specs/plan.md` (what, plus "Still to decide").
- **App folder:** `site/` (Astro). Everything users see lives here.
- **Owner:** the person running the crew. Agents sign as "<role> agent".
- **Main branch:** `main`. Local git; no GitHub remote yet.

## Commands (run from `site/`)
```
npm ci                                   # install (in a fresh worktree too)
npx astro dev --background               # start dev server, http://localhost:4321
npx astro dev stop                       # stop it
npm run check                            # type check + build: the gate for every task
npm run shoot -- <set> home <route> ...  # screenshots: light/dark x 1440/768/390
npm run capture -- <name> <url>          # capture a reference site into references/captures/
```
A second server on another port: `npx astro dev --port 4322`, then `DEV_URL=http://localhost:4322 npm run shoot -- ...`.

## Layout
- `site/`: the app (lane `ui`).
- `references/`: what the owner wants it to look like: `links.md`, `images/`, `captures/`.
- `docs/`: `design-brief.md`, `STYLE_GUIDE.md`, `tech-stack.md`, `lessons.md`.
- `specs/`: `mission.md`, `plan.md`, `now.md`, `tasks.md`, `decisions.md`, `inbox.md`, `reviews/`.
- `roles/`: one file per agent. `tooling/`: crew launcher and the owner's merge script.

## The crew
| Role | Writes to | Never touches |
|---|---|---|
| lead | `specs/` (not `inbox.md` if a secretary runs, not `reviews/`) | `site/` |
| design-research | `references/captures/`, `references/notes.md`, `docs/design-brief.md`, `docs/STYLE_GUIDE.md` | `site/`, `specs/` |
| ui-coder | `site/` on a task branch, in its own worktree | `specs/`, `docs/`, `references/` |
| reviewer | `specs/reviews/` | everything else |
| secretary (optional) | `specs/inbox.md` | everything else |

## How work flows
1. The owner drops references in `references/` (or gives them to any agent, who saves them there).
2. **design-research** captures each reference and writes `docs/design-brief.md` and
   `docs/STYLE_GUIDE.md`, citing which reference each choice came from.
3. **lead** turns `specs/plan.md` + the brief into small tasks in `specs/tasks.md` (one screen or
   one component each, smallest and safest first).
4. **ui-coder** takes the top open task, works on branch `task/<id>-<slug>` in worktree
   `.worktrees/<id>`, runs `npm run check`, takes before/after screenshots, commits, and messages
   the reviewer and lead.
5. **reviewer** checks out that exact commit in its own worktree, runs the checks, looks at the
   page in a browser and compares it with the brief and references. It writes
   `specs/reviews/<id>.md`: first line `APPROVED <commit>` or `CHANGES <commit>`.
6. **The owner merges** with `tooling/merge.ps1 <id>`. The script refuses unless the review approves
   the branch's latest commit and the checks pass. Agents can't merge (blocked in `.claude/settings.json`).

## Working
1. Stay in your folders. Build only what the task says; when fixing review comments, fix only what's listed.
2. **Never block on the owner.** Small choices: pick one, mark it **Tentative**, list it. Bigger ones:
   add an inbox item with the default you're using, and keep going with that default.
3. Commit only your own files: `git add <paths>`, never `git add -A` or `git add .`. Agents working on
   `main` (lead, design-research, reviewer) commit docs only.
4. Never claim a check passed, a task merged or a file exists without seeing it.
5. Never invent facts, content or results. Unknown content (bio, project names, dates, links) stays
   a visible placeholder like `[Project title]`, listed in the inbox.
6. A new library needs a reason in the handoff and a line in `docs/tech-stack.md`.
7. Secrets never go in the repo. Use env vars.
8. If files disagree (brief vs plan, plan vs decision), flag both sides; don't pick one.

## UI rules
- Read `docs/STYLE_GUIDE.md` before any visible change. Colours, fonts, sizes and spacing come from
  `site/src/styles/tokens.css` only: no raw hex values or pixel font sizes in components.
- Every visible change: before and after screenshots, light and dark, at 1440, 768 and 390px.
  No sideways scroll, no cut-off or overlapping text, readable contrast in both themes.
- Accessible by default: semantic HTML, alt text, visible focus, keyboard reachable, respects
  reduced motion.
- Screenshots and captures of third-party sites are never committed (`.screenshots/`, `references/captures/` are git-ignored).

## Messages
Any agent may message any other: `ListAgents`, then `SendMessage` with the full name it prints.
Message the lead for decisions and blockers only; read `specs/now.md` first. Start every message
and handoff with who you are: "From the ui-coder agent."

## Loop and stop
Run `/loop` to keep picking up work. Hold when `specs/now.md` says PAUSED. Stop if a file named
`STOP` exists in the repo root.
