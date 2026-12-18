# UI agent crew + portfolio

A small crew of Claude Code agents that builds a website from the references you give it (links,
images, notes), with you in charge. Nothing here is tied to one business: the only project-specific
parts are `specs/` (what to build), `references/` (how it should look) and `site/` (the app).

First project: a portfolio, in `site/` (Astro).

## The crew
| Agent | What it does |
|---|---|
| **design-research** | Captures your reference sites, studies your images, and writes the design brief and style guide, citing which reference each choice came from |
| **lead** | Turns the plan and brief into small tasks; keeps `now.md`, `decisions.md` and your inbox |
| **ui-coder** | Builds one task at a time on its own branch, with before/after screenshots |
| **reviewer** | Re-runs the checks, looks at the real page at desktop, tablet and phone size in both themes, approves or lists fixes |
| secretary *(optional)* | Keeps your inbox when it gets long |

**You:** give references, answer the inbox when convenient, and merge. Agents can't merge.

## How to use it
1. **Give references.** Add links to `references/links.md` with what you like about each, and drop
   images into `references/images/` (see `references/README.md`). Or paste them into any agent's chat.
2. **Start the crew:** `.\tooling\start-crew.ps1` opens a tab per agent. Paste each one's start
   prompt from `roles/<role>.md`. For one agent at a time, open a terminal and run
   `claude --name design-research` (etc.) instead.
3. **Read** `specs/inbox.md` (questions, each with the default being used) and
   `docs/design-brief.md` (approve it or say what to change).
4. **Merge** approved tasks: `.\tooling\merge.ps1 T3`. It refuses unless the reviewer approved the
   branch's latest commit and the site builds.
5. **Look at it:** `cd site; npm run dev`, then open http://localhost:4321.

Pause everyone: tell the lead (it writes PAUSED in `specs/now.md`). Emergency stop: create a file
named `STOP` in the repo root.

## Folder map
```
AGENTS.md          shared rules (Commands and "This project" are the only project-specific parts)
CLAUDE.md          loads AGENTS.md; says plain sessions aren't crew members
roles/             one file per agent, each with a start prompt
references/        your links, images and notes; captures/ (git-ignored)
docs/              design-brief.md, STYLE_GUIDE.md, tech-stack.md, lessons.md
specs/             mission, plan, now, tasks, decisions, inbox, reviews/
site/              the Astro app; scripts/shoot.mjs and scripts/capture.mjs
tooling/           start-crew.ps1, launch-agent.ps1, merge.ps1 (owner only)
.claude/           settings.json: deny rules (no merging, no force or history rewrites)
```

## Guardrails
- **Blocked** (`.claude/settings.json`): `git merge`/`pull`, `merge.ps1`, force-push, `reset --hard`,
  `clean -f`, `branch -D`, `restore`, history rewrites, recursive deletes.
- **Script** (`tooling/merge.ps1`): the approval must match the branch's latest commit, and
  `npm run check` must pass on the merged result.
- **Rules** (AGENTS.md): lanes, tokens-only styling, screenshots for every visible change, no
  invented content, defaults instead of waiting.

## Plugins and tools this kit uses
- `frontend-design` (design direction), `playwright` (agents browse reference sites live),
  `figma` (optional, for Figma links; sign in with `/mcp`).
- Node 22+, git. Playwright's Chromium is installed by `npm ci` + `npx playwright install chromium` in `site/`.

## Reuse on another project
Copy everything except `site/`, `references/` content and `specs/` content. Put your app in its own
folder, then update AGENTS.md "This project" and "Commands", `specs/mission.md` and
`specs/plan.md`. Keep `shoot.mjs`/`capture.mjs` (adjust the dev URL and theme key).

## Moving to GitHub later
Add a remote, turn on branch protection for `main` (require a PR), and swap `merge.ps1` for PRs:
the ui-coder pushes its branch and opens a PR, the reviewer comments `APPROVED <sha>`, you merge
on GitHub. Add a CI workflow that runs `npm ci && npm run check` in `site/`.

The previous kit's files are in `_original-backup/` (git-ignored). Delete that folder when you
no longer need it.
