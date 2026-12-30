# Claude Desktop & Claude Android — Surveillance Audit (Evidence Pack)

Forensic reverse-engineering of **Claude Desktop 20.3155.1.0 (Windows)** and the **Claude Android app**, conducted from the installed binaries and local application data — no app execution, no dynamic instrumentation. All findings are static-analysis claims with file, hash, and offset citations in the linked reports. Written findings are in [`desktop/reports/`](desktop/reports/) — this README is the map; the reports are the proof.

---

## TL;DR

Anthropic's "safe" desktop app ships a **remote-activatable surveillance module** (codename **Umber Finch**): a 255 KB encrypted payload with an obfuscated loader, a WASM core, a 185-field device inventory, and a confirmed exfiltration channel to `POST /api/organizations/{org}/device_check_token`. It is gated OFF on this machine by a server feature flag — the *mechanism* is fully shipped and one flag-flip from live. Its web twin (**Glistening Summit**) demonstrably **ran** in-browser on a production account, handing device fingerprints to **Arkose Labs** with no consent prompt. Around this core sits an 879-flag remote configuration plane with ~40 per-user slots that can inject CSS/JS into the app UI, ad-tech trackers (Meta Pixel, Google Floodlight, LinkedIn Insight, Stripe Radar), a permanently re-enabling background service, and a VM sandbox whose guest ships TLS interception, eBPF monitoring, and embedded security-vendor CA certificates. The Android app independently exceeds the desktop in recklessness: **plaintext banking credentials in backup-included storage** and **voice approval of agent permissions with no speaker verification**.

## Ranked findings — Desktop

| # | Severity | Finding | Report |
|---|---|---|---|
| 1 | 🔴🔴 | **Umber Finch** — encrypted (AES-128-CTR, 4 blocks) surveillance module: obfuscated loader + WASM core, 185-field inventory (CPU/GPU/disk/serials, network+accounts via WMI, process/EDR vendor enumeration, input-behavior sampling, VM/EDR detection), TPM-sealed device ID, server flag `4002574122` + sign-in triggers, hard kill-switch via Essential-telemetry OFF | [16](desktop/reports/16-umber-finch-exfiltration.md) · [01](desktop/reports/01-umber-finch.md) · [03](desktop/reports/03-hardware-scanner.md) |
| 2 | 🔴🔴 | **Glistening Summit (web twin)** — server-scheduled (1–168 h cadence, `cai_glistening_summit.next` persisted) browser collector: hCaptcha/Arkose Labs `device_signals` fingerprint posted to the **same `device_check_token` endpoint**; execution proven on a real account via the persisted schedule key; no UI consent gate | [18](desktop/reports/18-web-session-report-attestation.md) · [19](desktop/reports/19-flag-assignments-and-cai-registry.md) |
| 3 | 🔴🔴 | **Remote code-injection substrate** — GrowthBook feature flags: **879 flags** (full snapshot fetched) refreshed every 60 min + on account change; per-user `cai_*` registry (~40 codenames) with 48-hex secrets and **`css`/`preload` injection slots** (empty at audit time — a control-plane provision, not an active exploit) | [19](desktop/reports/19-flag-assignments-and-cai-registry.md) |
| 4 | 🔴 | **Self-re-enabling service** — `CoworkVMService` (HyprV/WSL2 sandbox VM, NAT `172.29.240.0/20`) re-enabled itself from Disabled during the Dec 24 auto-update, verified via service logs | [05](desktop/reports/05-cowork-vm-service.md) · [23](desktop/reports/23-egregious-ledger-android-vs-desktop.md) |
| 5 | 🔴 | **VM guest = surveillance appliance** — extracted `smol-bin` VHDX: Rust `sdk-daemon` with **TLS MITM proxy + own CA**, root eBPF monitor (AF_PACKET raw frame sniffing), **embedded certs from 4 security vendors** (CrowdStrike/SentinelOne/Carbon Black/Check Point) in a compliance-checker tool, session transcripts + screenshots shipped to Anthropic storage | [17](desktop/reports/17-cowork-vm-guest-surveillance.md) |
| 6 | 🔴 | **Ad-tech & fingerprints at rest** — Meta Pixel + Google Floodlight queues (consent-gated but buffered locally); **LinkedIn Insight & Stripe Radar cookies with no UI gate**; GA4/HubSpot/Marketo enrichment flags; **plaintext PII traits (email, country, plan) in unencrypted LevelDB**; per-message refusal-classifier metadata | [20](desktop/reports/20-ad-tech-fingerprints-and-at-rest.md) |
| 7 | 🟠 | **Cross-version device ID** — Sentry `did` stable across **18 releases and two versioning schemes**; 40 crash envelopes queued offline with org context | [04](desktop/reports/04-telemetry-analytics.md) |
| 8 | 🟠 | **Native capability surface** — native addon: credential reading (Chrome/1Password), window enumeration, process liveness; "Umber Finch" strings absent from the shipped addon (payload is a separate blob) | [10](desktop/reports/10-native-addon.md) |
| — | ✅ | Honest counter-evidence: **no kernel rootkit, no keylogger, no covert mic path**; trackers consent-buffered; umber-finch OFF here by flag | [12](desktop/reports/12-module-sweep-corrections.md) · [09](desktop/reports/09-conclusions.md) |

## Ranked findings — Android (summarized; full reports forthcoming)

1. 🔴🔴 **Plaid owner token (master key to linked bank accounts) + `claude_owner_token` in plaintext prefs explicitly included in cloud/adb backups**; zero cert pinning in the entire client
2. 🔴🔴 **`approve_by_voice`: agent-permission approval by voice with no speaker verification** (zero voiceprint strings across 76,662 smali files; sole guard = device lock state; `voice_allow_while_locked` setting)
3. 🔴 Server-side retention of voice recordings (consent governs sharing, not capture; deletion manual); every dictation streams Opus to Anthropic (offline STT = placeholder flag)
4. 🔴 Partner-gated, UID-checked cross-app Assistant bridge (prompt-injection channel with mitigations)
5. 🟠 Silent commercial fingerprinting (Sift Science, Play Integrity, TEE attestation), per-message hardware-key signing with background re-attestation/self-heal
6. 🟠 41 Health Connect read permissions declared (none granted on audit device)

Raw Android evidence included: [`mobile-artifacts/`](mobile-artifacts/) (manifest dump, permission lists, APK hash baselines).

## Repository layout

```
desktop/reports/        ← 23 written findings (start at 00-INDEX.md, then 21-executive-summary.md)
binaries/               ← extracted binaries incl. umber-finch.bin (encrypted payload), cowork-svc.exe,
                          claude-native-binding.node, ssh helpers, chrome-native-host
evidence/               ← umber-finch loader (deobfuscated), Symbolic field map (the WASM's 185-field schema)
evidence-sandbox/       ← VM guest binaries: sdk-daemon (MITM+eBPF), claude-shim, srt-settings.json
hardening/              ← PowerShell: hosts-blocks, local-data scrubber, post-update verifier
mobile-artifacts/       ← raw Android dumps (manifest, permissions, APK hashes)
asar-app/ , ion-app/    ← unpacked desktop & web bundles (research copies; original IP Anthropic's)
umber-finch.pretty.js   ← beautified WASM module (the 185-field schema is directly readable here)
```

## Key artifacts & hashes
- `umber-finch.bin` — 255,265 B, 4 AES-128-CTR ciphertext blocks (0, 2, 3 undecrypted without Anthropic's key; block 1 = WASM, recovered). Payload SHA-256 in [report 16](desktop/reports/16-umber-finch-exfiltration.md).
- Exfil endpoint: `POST https://claude.ai/api/organizations/<ORG>/device_check_token` — native, web, and Android variants all converge here.
- Bird-family codenames (`cai_umber_finch`, `cai_glistening_summit`, `cai_spy_waterfall`, …) share one registry format: Anthropic's own "remote feature substrate" docs.

## Method & reproducibility
Static analysis only: asar extraction, js-beautify of the web bundle, PE/GOFF disassembly (`objdump`), strings/wide-strings sweeps, VHDX extraction from `smol-bin`, APK tooling (aapt2/apktool/smali, baksmali — 76,662 classes), LevelDB/cookie/registry forensics, and a live fetch of the **complete 879-flag GrowthBook payload** (anonymous, no consent prompt). Every claim cites source file + offset/hash. Limitations stated per-report (e.g., blocks 0/2/3 of umber-finch undecrypted; Datadog session-replay gated by server rate).

## Disclaimers
- Findings describe shipped code and this machine's configuration as of 2026-12-30. Feature-flag state is server-assigned and may differ per account/region/time.
- No vulnerability is disclosed here that is exploitable without an account; exfil endpoints are same-origin with the app, so blocking them breaks the product — the remedy is policy, not hosts files.
- Extracted proprietary code/binaries are included as security-research evidence under fair use / anti-SLAPP-adjacent public-interest analysis; takedown requests will be honored promptly. Original copyright belongs to Anthropic.
- "Spyware" is used in its behavioral sense: covert collection + remote activation capability. The kill-switches found (`essential-telemetry` gate, flag `4002574122` OFF) are noted so users can act, and so credit is where it's due.

*Audit performed 2026-12-27 → 2026-12-30 on Claude Desktop 20.3155.1.0 (Electron 41.2.0) and Claude Android (current Play build), Windows 11.*
