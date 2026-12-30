# Scrub local spyware-relevant leftovers. CLOSE Claude Desktop fully first (tray too).
# Usage:
#   .\scrub-local-data.ps1                    -> shows what exists
#   .\scrub-local-data.ps1 -Cookies           -> delete all webview cookies (signs out of claude.ai inside app)
#   .\scrub-local-data.ps1 -Pii               -> wipe Local/Session Storage (plaintext email traits, cai_* cache, glistening schedule) + Sentry backlog
param([switch]$Cookies,[switch]$Pii)
$ErrorActionPreference='Stop'
$d="$env:APPDATA\Claude"
if(-not (Test-Path $d)){ Write-Host "no $d"; exit }
if(Get-Process -Name Claude -ErrorAction SilentlyContinue){ Write-Host "Claude still running - close it first"; exit 1 }
Write-Host "== inventory =="
foreach($p in @("$d\Network\Cookies","$d\Local Storage","$d\sentry","$d\config.json")){
  if(Test-Path $p){ Write-Host "  present: $p" } }
if($Cookies){ Remove-Item "$d\Network\Cookies*" -Force -EA SilentlyContinue; Write-Host "cookies removed" }
if($Pii){
  Remove-Item "$d\Local Storage" -Recurse -Force -EA SilentlyContinue
  Remove-Item "$d\Session Storage" -Recurse -Force -EA SilentlyContinue
  Remove-Item "$d\sentry" -Recurse -Force -EA SilentlyContinue
  Write-Host "PII caches wiped (UI prefs + cached API responses + sentry device id). Login survives (tokens live in config.json)."
}
Write-Host "Done."
