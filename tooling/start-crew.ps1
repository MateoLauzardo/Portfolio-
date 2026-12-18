# Opens one terminal tab per agent role, each running Claude Code under that role's name.
# Usage (from anywhere):  .\tooling\start-crew.ps1            # default crew
#                         .\tooling\start-crew.ps1 lead,ui-coder,reviewer
# Then paste each role's start prompt (roles/<role>.md, "Start prompt") into its tab.
param([string[]]$Roles = @("lead", "design-research", "ui-coder", "reviewer"))

$repo   = Split-Path -Parent $PSScriptRoot
$ps     = "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe"
$launch = Join-Path $PSScriptRoot "launch-agent.ps1"

if (Get-Command wt -ErrorAction SilentlyContinue) {
  $wtArgs = @()
  foreach ($r in $Roles) {
    if ($wtArgs.Count) { $wtArgs += ";" }
    $wtArgs += "new-tab", "-d", "`"$repo`"", "--title", $r, "--suppressApplicationTitle",
               $ps, "-NoExit", "-ExecutionPolicy", "Bypass", "-File", "`"$launch`"", $r
  }
  Start-Process wt -ArgumentList $wtArgs
} else {
  # No Windows Terminal: one window per role.
  foreach ($r in $Roles) {
    Start-Process $ps -WorkingDirectory $repo -ArgumentList "-NoExit", "-ExecutionPolicy", "Bypass", "-File", "`"$launch`"", $r
  }
}
