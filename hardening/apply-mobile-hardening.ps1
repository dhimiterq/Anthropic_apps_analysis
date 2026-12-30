# apply-mobile-hardening.ps1 — Claude Android hardening & verification (A-series)
# Run: powershell -ExecutionPolicy Bypass -File apply-mobile-hardening.ps1 [-Revoke] [-DisableRestore]
# Requires: adb (Android platform-tools), device connected & authorized.
param(
    [string]$Adb = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe",
    [string]$Pkg = "com.anthropic.claude",
    [switch]$Revoke,        # actually revoke dangerous permissions
    [switch]$DisableRestore # block auto-restore of app data on reinstall
)

if (-not (Test-Path $Adb)) { Write-Host "[x] adb not found at $Adb" -ForegroundColor Red; exit 1 }
$devs = & $Adb devices | Select-Object -Skip 1 | Where-Object { $_ -match "\tdevice$" }
if (-not $devs) { Write-Host "[x] no authorized device" -ForegroundColor Red; exit 1 }

function A([string[]]$a) { (& $Adb shell @a) -join "`n" }

Write-Host "== device/app baseline ==" -ForegroundColor Cyan
$raw = A @("dumpsys", "package", $Pkg)
$vm = [regex]::Match($raw, 'versionName=(\S+)')
$vc = [regex]::Match($raw, 'versionCode=(\S+)')
Write-Host ("  {0}  {1}" -f $vm.Value, $vc.Value)

Write-Host "`n== permission state (dangerous set) ==" -ForegroundColor Cyan
foreach ($p in @("android.permission.RECORD_AUDIO","android.permission.ACCESS_FINE_LOCATION","android.permission.ACTIVITY_RECOGNITION","android.permission.POST_NOTIFICATIONS")) {
    $m = [regex]::Matches($raw, [regex]::Escape($p) + ':.*granted=(\w+)') | Select-Object -First 1
    if ($m) { Write-Host ("  {0} granted={1}" -f $p, $m.Groups[1].Value) } else { Write-Host "  $p : no runtime entry" }
}

Write-Host "`n== appops (mic / location last access) ==" -ForegroundColor Cyan
foreach ($op in @("RECORD_AUDIO","FINE_LOCATION")) {
    $r = A @("appops", "get", $Pkg, $op)
    Write-Host "  ${op}: $($r -replace "`r|`n",' ')"
}

if ($Revoke) {
    Write-Host "`n== revoking dangerous permissions ==" -ForegroundColor Yellow
    foreach ($p in @("android.permission.RECORD_AUDIO","android.permission.ACCESS_FINE_LOCATION","android.permission.ACTIVITY_RECOGNITION")) {
        A @("pm", "revoke", $Pkg, $p) | Out-Null
        Write-Host "  revoked $p"
    }
    Write-Host "  NOTE: mic revocation breaks voice/dictation until re-granted." -ForegroundColor DarkYellow
} else {
    Write-Host "  (dry-run: pass -Revoke to revoke mic/location)" -ForegroundColor DarkGray
}

if ($DisableRestore) {
    Write-Host "`n== disabling data auto-restore ==" -ForegroundColor Yellow
    A @("bm", "restore-enable", $Pkg, "false")
} else {
    Write-Host "  (dry-run: pass -DisableRestore to block backup auto-restore)" -ForegroundColor DarkGray
}

Write-Host "`n== manual checklist (cannot be scripted) ==" -ForegroundColor Cyan
@'
  [ ] Google One -> Backups -> App data: turn OFF for Claude  (A03: plaid_id_owner_token +
      claude_owner_token are plaintext in app_prefs.xml, which is in the backup include-list.
      This toggle is the ONLY user-side fix.)
  [ ] Claude app settings: keep "approve by voice" OFF; do not enable voice from lockscreen
      (A05: zero speaker verification exists in code - whoever speaks, approves).
  [ ] Health Connect: periodically re-verify Claude has no data grants
      (adb shell cmd healthconnect | grep -i anthropic)          (A01: 41 read perms declared)
  [ ] Sensitive text: avoid dictation - it streams Opus audio to server, offline STT is a
      placeholder flag                                             (A04)
  [ ] After every app self-update (releases.claude.com): re-run this script; attestation
      flags/trials are server-side and can change behavior silently  (A06)
  [ ] Runtime proof (optional): mitmproxy user-CA + `adb shell settings put global http_proxy <host>:8888`
      -> watch device_check_token / siftscience / voice_stream flights. Remember:
      `adb shell settings put global http_proxy :0` afterwards.   (no pinning, A03)
'@

Write-Host "`n[ok] mobile hardening pass complete" -ForegroundColor Green
