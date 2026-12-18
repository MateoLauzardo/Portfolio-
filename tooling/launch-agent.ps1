# Starts one Claude Code session named after its role, so other agents can find it with ListAgents.
# Called by start-crew.ps1.  Usage: .\tooling\launch-agent.ps1 <role>
param([Parameter(Mandatory)][string]$Name)

# Use your Claude login, not a paid API key that may be set in the environment.
Remove-Item Env:ANTHROPIC_API_KEY -ErrorAction SilentlyContinue
$Host.UI.RawUI.WindowTitle = $Name
claude --name $Name
