# Lessons baked into this kit

From running a larger agent crew before. Why the rules are the way they are.

## Keep
- **Files, not chat, are the memory.** `now.md`, `decisions.md` and `inbox.md` let any agent pick up cold.
- **Defaults instead of waiting.** Every question goes out with a default, so work never stops.
- **Tentative labels.** Guesses stay visible and easy to change later.
- **A separate reviewer that re-runs everything** and looks at the real page. It catches what authors miss.
- **Research before code.** Here: the design brief before any screen.
- **Mechanical guardrails beat written rules.** Merges that skipped review happened whenever "only
  merge after approval" was just a rule. Here agents are blocked from merging, and `merge.ps1` checks
  the approval matches the latest commit.

## Avoid
- **Big crews.** Start with lead, design-research, ui-coder and reviewer; add roles only when one is overloaded.
- **Scope creep.** If a task's scope changes, close it and add a new one.
- **A stale inbox.** Keep the short list under 10; settle contradictions early.
- **Decisions lost in other sessions.** If the owner decides something in your session, message the lead.
- **Screenshots nobody sees.** Agents can't upload images, so the reviewer takes its own and looks at them.
- **Restarting late.** Restart sessions after changing `.claude/` settings, plugins or env vars.
