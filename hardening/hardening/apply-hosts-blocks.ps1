# Requires Administrator. Idempotent. Adds a marked block to hosts; delete the marked block to revert.
$ErrorActionPreference='Stop'
$m1='# BEGIN claude-spyware-hardening'; $m2='# END claude-spyware-hardening'
$hosts="$env:SystemRoot\System32\drivers\etc\hosts"
$lines=@(Get-Content $hosts -Encoding UTF8)
# drop any previous marked block
$keep=@(); $skip=$false
foreach($l in $lines){
  if($l -like "$m1*"){$skip=$true; continue}
  if($l -like "$m2*"){$skip=$false; continue}
  if(-not $skip){$keep+=$l}
}
$block=@(
 $m1,
 '// trackers & telemetry endpoints from the Claude Desktop audit. Remove this block to revert.',
 '# --- ad trackers (safe: app does not need them) ---',
 '0.0.0.0 snap.licdn.com','0.0.0.0 px4insight.linkedin.com','0.0.0.0 px.ads.linkedin.com','0.0.0.0 dc.ads.linkedin.com',
 '0.0.0.0 connect.facebook.net','0.0.0.0 an.facebook.net',
 '0.0.0.0 doubleclick.net','0.0.0.0 stats.g.doubleclick.net','0.0.0.0 googleadservices.com',
 '# --- telemetry intake (app works; data only queues locally) ---',
 '0.0.0.0 browser-intake-us5-datadoghq.com',
 '# --- optional: uncomment Stripe Radar block only if you never open Billing ---',
 '#0.0.0.0 m.stripe.com',
 '#0.0.0.0 m.stripe.network',
 '# --- optional: uncomment to stop Sentry crash reporting (queue grows locally) ---',
 '#0.0.0.0 o1046027.ingest.sentry.io',
 '# DO NOT BLOCK: claude.ai / anthropic.com (core), hcaptcha.com + h-captcha.com (login CAPTCHA),',
 '# GrowthBook/flag CDN (flag fetch failures degrade features), SSO domains you log in through.',
 $m2)
Set-Content $hosts -Value ($keep + $block) -Encoding UTF8
ipconfig /flushdns | Out-Null
Write-Host "Applied. Verify: Resolve-DnsName snap.licdn.com returns 0.0.0.0 (or hosts hit)."
