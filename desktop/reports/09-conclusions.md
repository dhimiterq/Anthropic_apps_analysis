# Finding 09 — Conclusions & mitigations

> **🏁 FINAL WORDING NOW LIVES IN [21-executive-summary.md](21-executive-summary.md); mitigations implemented in [22-hardening.md](22-hardening.md) (`hardening\*.ps1`).**
> **Further supersession:** Findings 19–20 proved the *web* device check (`glistening_summit`) DID run on this machine (schedule key, Dec 27→28), Stripe Radar + LinkedIn Insight fingerprints fired, and plaintext PII traits sit in LevelDB — so “never ran on this machine” below applies **only to the native umber-finch module**.

> **⚠ SUPERSEDED IN PART — see [16-umber-finch-exfiltration.md](16-umber-finch-exfiltration.md).** After Symbolic Software's Dec 29 decryption of `umber-finch.bin` (WASM, 185 fields) and my independent cross-verification (4-block structure, wrapper IDs, protocol), the verdict below changes: **data exfiltration is CONFIRMED by design** — a 3-stage `POST /api/organizations/{org}/device_check_token` flight shipping a 185-field device/user/network/hardware inventory sealed with TPM attestation. What remains true: it has **never run on this machine** (0 log lines, no `umber-finch-3` token), it targets anti-abuse fingerprinting (not credentials/documents), and activation is a server-flag decision.

## Verdict

**Claude Desktop 20.3155.1.0 is not "spyware" in the credential-stealing sense — no data exfiltration to third parties, no keylogger, no installed-software registry sweep, no browser-data harvesting was found.** However it contains a **tier of covert, opt-out-immune device fingerprinting** ("Umber Finch", Finding 01) that most users would reasonably call spyware once they knew: undisclosed, obfuscated, TPM-attested, input-behavior-sampling, remotely enabled, and explicitly labeled by its own code as resistant to analysis.

### Risk ranking

| # | Finding | Real risk on this machine | Risk if flagged in |
|---|---|---|---|
| 01 | umber-finch anti-fraud fingerprinting | never ran | HIGH: hardware fingerprint + TPM attestation + behavior sampling, "essential" (non-disableable) |
| 02 | MachineGuid device registry | never ran | MED-HIGH: cross-account persistent device tag |
| 03 | WMI hardware scanner | flag-off | MED: manufacturer/model to telemetry, flag-activatable |
| 04 | Analytics (1,391 events) + Sentry | session heartbeats observed | MED: dense usage telemetry |
| 05 | VM svc + EDR sensor gate | dormant (VM never used) | LOW (in-guest EDR, not host) |
| 06 | Native host / Computer Use | not installed | LOW-MED (feature-gated) |

### Relationship to the BleepingComputer article
The "System Scanner" that was removed after backlash (installed-software/registry inventory) is indeed **gone** from this build. What replaced it is *narrower but deeper*: fewer collectors (umber-finch, device registry, one WMI call) with much stronger identification power (TPM keys, MachineGuid HMAC) and stricter invisibility. "Removed the scanner, kept the mission."

## Mitigations already applied on this machine

1. `CoworkVMService` **stopped** and start type **Disabled** (registry `Start=4`) — kills the VM/linked-computer path (Findings 02 & 05 surfaces).
2. VM bundle never downloaded (`yukonSilver unsupported`) — Cowork sandbox never existed here.
3. Browser native-messaging host never registered.
4. (Recommended) Sign out of Claude Desktop, or accept that umber-finch fires on sign-in/launch **if your account is ever assigned flag `4002574122`**.

## Additional mitigations available

- **Disable "Essential telemetry" in Claude's own settings** — code-verified hard gate: the umber-finch run condition includes `!telemetry.disableEssential` (`c()` in `umber-finch.pretty.js`). This is a *user-level* lever, not just enterprise: when essential telemetry is off, the module does not execute at all. (Side effects: crash intake `api/landfill` + Datadog RUM also stop — acceptable.)
- **Firewall/proxy block:** deny `claude.ai/api/organizations/*/device_check_token` — stage-1 POST fails, nothing is ever collected or sent; log shows `[umber-finch] not sent`. Fails open, so a plain block is cleaner than signing out.
- **Re-check after every Store update:**
  ```
  reg query HKLM\SYSTEM\CurrentControlSet\Services\CoworkVMService /v Start   (expect 0x4)
  dir %APPDATA%\Claude\umber-finch* %APPDATA%\Claude\ant-device-registry.json (expect: not found)
  ```
- **Flag watch:** grep the new `app.asar` after updates for `4002574122`, `umber-finch`, `skerry-burdock`, `computerBanned`, and any new bird-color codenames.

## Evidence index (all in `Downloads\claude-re\`)

- `umber-finch.pretty.js` — beautified umber-finch module (444 lines)
- `asar-app/.vite/build/index.chunk-e7pacadj.js` — original module
- `asar-app/resources/umber-finch.bin` — 255,597 B encrypted payload (SHA of file is what gets sent as attestation input)
  SHA-256: `9F95CF5235891C154B92B2AB55AFCE0BC15E7EC924621AA1D5CCE6FA2F3A3A08`
- `asar-app/.vite/build/index.chunk-5xh687h2.js` — DeviceRegistry + headers + analytics catalog
- `asar-app/.vite/build/index.pre.js` — WMI scanner + Sentry DSN
- `WindowsApps-Claude/app/resources/cowork-svc.exe` — Go VM/EDR service
- `Roaming-Claude/sentry/queue/` — 44 telemetry envelopes actually queued
- `evidence-umber-finch.json` — Symbolic Software's full 185-field capability map (saved copy of https://symbolic.software/data/umber-finch.json)
- Block hashes inside `umber-finch.bin`: b0 `533d984c…` (53,730 B, unknown), b1 `bb3a90f7…` (62,558 B = recovered WASM), b2 `1b6d1d05…` (63,440 B, unknown), b3 `4c9883d1…` (75,853 B, unknown)
- `WindowsApps-Claude/app/resources/app.asar` (155 MB) + `ion-dist.asar` (186 MB, UI assets, 6,711 files)

*Analysis by pi · model qwen3.8-flash-next · 2026-12-29*
