# Claude Desktop 20.3155.1.0 — Spyware Analysis Report Set

**Target:** Claude Desktop for Windows, package `Claude_20.3155.1.0_x64__pzs8sxrjxfjjc`
**Machine:** analysis host (user `<user>`), analyzed 2026-12-29
**Method:** full copy of app data + app package → `Downloads\claude-re\`; unpacked `app.asar` (Electron JS) and static analysis of native binaries (`cowork-svc.exe`, `chrome-native-host.exe`); inspection of data at rest (Sentry queue, config, logs).

## Contents

| File | Finding |
|---|---|
| [01-umber-finch.md](01-umber-finch.md) | ⚠️ **PRIMARY FINDING** — hidden anti-fraud device-fingerprinting module "umber-finch" |
| [02-device-registry.md](02-device-registry.md) | `MachineGuid` fingerprinting in the "linked computers" DeviceRegistry |
| [03-hardware-scanner.md](03-hardware-scanner.md) | WMI hardware-model scanner (the class of code removed after the BC article) — still present, flag-gated |
| [04-telemetry-analytics.md](04-telemetry-analytics.md) | 1,391 analytics events, Sentry crash reporting, "essential telemetry" semantics |
| [05-cowork-vm-service.md](05-cowork-vm-service.md) | `cowork-svc.exe` — VM service, and the embedded **EDR sensor deployment** subsystem |
| [06-native-host-computer-use.md](06-native-host-computer-use.md) | Browser native-messaging host + Computer-Use app enumeration |
| [07-network-endpoints.md](07-network-endpoints.md) | Endpoint inventory |
| [08-local-data-at-rest.md](08-local-data-at-rest.md) | What the app actually stored on this machine |
| [09-conclusions.md](09-conclusions.md) | Verdict and mitigations |
| [10-native-addon.md](10-native-addon.md) | ⚠ `claude-native-binding.node` — direct-syscall Rust engine, umber-finch interpreter, SableOtter input injection |
| [11-watch-record-voice.md](11-watch-record-voice.md) | Watch/Record mode — screen frames + raw mic PCM (consent-gated) |
| [12-module-sweep-corrections.md](12-module-sweep-corrections.md) | skerry-burdock held grants, stealth-relaunch marker, **false-positive corrections** (ancientJournal, dsregcmd) |
| [13-companion-binaries.md](13-companion-binaries.md) | Native host, smol-bin VHDX, SSH helpers, O365 MCP, ion-dist |
| [14-web-bundle-rum-signing.md](14-web-bundle-rum-signing.md) | ⚠ claude.ai bundle: Datadog RUM **session-replay capability (rate 0)**, TPM-signed telemetry, device-check session kills |
| [15-native-deepdive-round3.md](15-native-deepdive-round3.md) | umber-finch.bin undecryptable verdict, full native service registry, **879 remote flags**, landfill crash intake, telemetry toggles |
| [16-umber-finch-exfiltration.md](16-umber-finch-exfiltration.md) | 🔴 **FINAL: DATA EXFILTRATION CONFIRMED** — 4-block payload verified, full device_check_token 3-stage protocol, 185-field map cross-check, user-level kill-switches |
| [17-cowork-vm-guest-surveillance.md](17-cowork-vm-guest-surveillance.md) | 🔴 Cowork VM guest toolchain (extracted from `smol-bin.x64.vhdx`): TLS-MITM proxy stack, eBPF tap, host-CA mirroring + distrust list, `hidefs` invisibility, CrowdStrike/SentinelOne/CheckPoint/TrendMicro **EDR installer marketplace**, self-updater; VM service runtime-log corrections |
| [18-web-session-report-attestation.md](18-web-session-report-attestation.md) | 🔴 Web twin of the device check (`browser_report`/`glistening_summit`, 1–168 h server-scheduled, hCaptcha **device_signals to Arkose Labs**), WebAuthn re-attestation + passkey inventory, `client_attestation` w/ `software_shim` VM detection, Chalk education verification, extension IDs, false-positive corrections |
| [19-flag-assignments-and-cai-registry.md](19-flag-assignments-and-cai-registry.md) | 🔴🔴 **THIS account is flagged**: `glistening_summit` scheduled Dec 28 (web device check ran here → Arkose holds this device's fingerprint), per-feature `cai_*` **secrets + css/preload injection slots** registry, `sshTransportFlag.on=true`, `dispatchOffAccounts` on this org:account, updater self-staged Dec 24 20:38 UTC |
| [20-ad-tech-fingerprints-and-at-rest.md](20-ad-tech-fingerprints-and-at-rest.md) | 🔴 **DoubleClick Floodlight + Meta Pixel** consent-buffered in localStorage; **Stripe Radar & LinkedIn Insight cookies actually present**; GA4/HubSpot/**Marketo enrichment** org flags; **plaintext PII traits** (email, country, plan) in LevelDB; refusal-classifier metadata stored per message; **permanent Sentry `did`** across 18 releases (40 offline envelopes); second org `<ORG2>` |
| [21-executive-summary.md](21-executive-summary.md) | 🏁 **FINAL SYNTHESIS** of Findings 01–20: 7-layer surveillance stack table, third-party holder list, this-machine run ledger, control-plane persistence (service resurrection, injection slots, forced updates) |
| [22-hardening.md](22-hardening.md) | 🛡️ Hardening plan + runnable scripts in `hardening\`: hosts tracker blocks, PII/cookie scrub, post-update safety check (hash baselines, service Disabled, glistening schedule), re-disable one-liner |
| [23-egregious-ledger-android-vs-desktop.md](23-egregious-ledger-android-vs-desktop.md) | ⚖️ THE LEDGER — distilled ranking: Android top-6 (bank owner tokens plaintext in backup-included prefs, voice approval with zero speaker verification, mic→server one-way, zero pinning, invisible fraud estate, exported prompt channel) vs Desktop/Web top-8 (umber-finch, glistening_summit ran here, refusal metadata + PII, consent-queue adtech, cai_* injection slots, permanent did, resurrection log, 879-flag plane) + counter-evidence ledgers for both |

**Supporting artifacts in this folder:**
- `umber-finch.pretty.js` — beautified source of the umber-finch module (`index.chunk-e7pacadj.js`)
- `asar-app/` — full unpacked `app.asar`
- `WindowsApps-Claude/` — full app package copy
- `Roaming-Claude/`, `Local-Claude/`, `ProgramData-Claude/` — app data copies
