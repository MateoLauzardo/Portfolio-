# The owner's merge. Agents are blocked from running this (.claude/settings.json).
# Usage, from the repo root on main:  .\tooling\merge.ps1 T3
#
# Refuses unless:
#   - you're on main with no uncommitted changes to tracked files;
#   - specs/reviews/<id>.md starts with "APPROVED <sha>" and <sha> is the branch's latest commit;
#   - `npm run check` passes on the merged result (tested before the merge commit is made).
param([Parameter(Mandatory)][string]$Id)
$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

function Fail($msg) { Write-Host "REFUSED: $msg" -ForegroundColor Red; exit 1 }

if ((git branch --show-current) -ne "main") { Fail "switch to main first (git switch main)." }
if (git status --porcelain --untracked-files=no) { Fail "main has uncommitted changes. Commit or stash them." }

$branches = @(git branch --list "task/$Id-*" --format "%(refname:short)")
if ($branches.Count -ne 1) { Fail "expected exactly one branch task/$Id-*, found: $($branches -join ', ')" }
$branch = $branches[0]
$head = (git rev-parse $branch).Trim()

$review = "specs/reviews/$Id.md"
if (-not (Test-Path $review)) { Fail "no review yet ($review)." }
$first = (Get-Content $review -TotalCount 1).Trim()
if ($first -notmatch '^APPROVED ([0-9a-f]{7,40})$') { Fail "review says: '$first'" }
if (-not $head.StartsWith($Matches[1])) { Fail "approval is for $($Matches[1]) but $branch is now at $head. Needs a new review." }

Write-Host "Approved $branch at $head. Test-merging..."
git merge --no-ff --no-commit $branch
if ($LASTEXITCODE -ne 0) { git merge --abort; Fail "merge conflict. Ask the ui-coder to rebase on main." }

Push-Location site
try {
  npm ci --silent
  if ($LASTEXITCODE -ne 0) { throw "npm ci failed" }
  npm run check
  if ($LASTEXITCODE -ne 0) { throw "npm run check failed" }
} catch {
  Pop-Location; git merge --abort; Fail "$_ on the merged result. Nothing was merged."
}
Pop-Location

git commit -m "Merge $branch ($Id)" -m "Reviewed: $review ($head)"
Write-Host "Merged $branch. Tell the lead; the ui-coder can remove its worktree." -ForegroundColor Green
