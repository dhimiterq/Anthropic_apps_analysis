# 21 — EXECUTIVE SUMMARY: Claude Desktop 20.3155.1.0 forensic audit (Findings 01–20)

## Verdict
**Claude Desktop ships a layered, remotely-orchestrated surveillance substrate that is opt-out only where Anthropic chooses to expose a switch.** It is not credential-stealing malware; it is industrial-grade anti-fraud fingerprinting + usage telemetry + an ad-tech stack, wrapped in code obfuscation, per-feature secrets, and analysis-resistant naming (Symbolic Software's own quote: the module is *"explicitly labeled by its own code as resistant to analysis"*). On **this** machine: the worst module (umber-finch native, 185-field inventory) never ran, but the **web twin (`glistening_summit`) demonstrably ran in December** and demanded a re-report within ~24 h, Stripe Radar and LinkedIn Insight fingerprints **actually fired**, per-launch Sentry beacons carry a **permanent install ID**, and this account **is assigned** server-side programs (`glistening_summit`, ssh-transport `on`, a "dispatch off" marker).

## The surveillance stack, by layer
| Layer | Codename / mechanism | Payload | Trigger | Ran here? |
|---|---|---|---|---|
| L1 Native device check | **umber-finch** + flag `4002574122` + TPM-sealed WASM | 185 fields: HW, accounts, network, behavior sampling | server flag + sign-in | **No** (0 logs, no token receipt) |
| L1′ Web twin | **glistening_summit** `browser_report` | hCaptcha/**Arkose** device fingerprint → Anthropic *and* Arkose | server schedule 1–168 h | **YES** (schedule key, Dec 27→28) |
| L2 Identity/attestation | `client_attestation`, WebAuthn re-attestation | device key, hw-vs-`software_shim` class, passkey portfolio + providers | login, 2FA, sensitive ops | Likely (login flows) |
| L3 Usage telemetry | 1,391-event analytics catalog → `event_logging/v2/batch`, Datadog RUM (replay rate=0, server-flippable), Sentry | UI events, org uuid, perf | every session | **YES** (40 queued envelopes) |
| L4 Marketing | Floodlight, Meta Pixel (consent-buffered); GA4, HubSpot, **Marketo enrichment** (org flags) | conversions, enrichment | consent/org gate | Pixels locked; **Stripe Radar + LinkedIn fired** |
| L5 VM sandbox (Cowork) | `sdk-daemon` in `smol-bin.x64.vhdx` | TLS-MITM of all anthropic/claude traffic, eBPF tap, host-CA mirroring, `hidefs` invisibility, **EDR installer marketplace** (CrowdStrike/SentinelOne/CheckPoint/Trend/Tanium/ESET) | VM workload run | No (VM bundle never downloaded; service **Disabled**) |
| L6 Input/OS reach | `claude-native-binding.node`: Nt* syscalls, SableOtter input engine; Watch/Record screen+voice | input events, screen, audio | feature use | Not used |
| L7 Control plane | 879 GrowthBook flags (60-min refresh), `cai_*` registry: per-user 48-hex **secrets + `css`/`preload` injection slots**, Store self-update staging, service resurrection loop (×63) | remote behavior/UI/code | server, always | **YES — always on** |

## Third parties holding data from "just using Claude"
**Arkose Labs** (device fingerprint via browser_report — ran here), **Stripe** (Radar machine fingerprint — cookie present), **LinkedIn** (Insight Tag — cookies present), **Datadog/Sentry** (telemetry/crash), Google/Meta ad networks (installed, consent-locked), AWS/GCP/Azure ownership proofs (on appeals).

## Control-plane findings that outlast any single collector
- Store/updater swaps **re-enable** `CoworkVMService` (Dec 24, minute-exact correlation with updater staging) → disable must be **re-checked after every update**.
- The app re-`start`s its service every 5 min when stopped (resurrection loop) — harmless only while StartType stays Disabled.
- `cai_*` `preload:[]` slots = ready-made **remote script-injection channel** per feature per user (empty so far).
- Refusal classifiers store *which messages you sent tripped which category*, locally, in plaintext, alongside unencrypted email/country/plan traits.

## Status ledger for this machine (<user>, Dec 2026)
RAN: L3 (full), L4-partial (Stripe/LinkedIn), L1′ glistening (server-confirmed), L7 always.
NEVER RAN: L1 umber-finch (would fire on any flag assignment — one server decision away), L5, L6, Floodlight/Meta pixels.
KILLS APPLIED: `CoworkVMService` Stopped+Disabled; no VM bundle; no browser native-host.
KILLS AVAILABLE: Essential-telemetry OFF (hard code gate `!telemetry.disableEssential` for L1), network block `*/device_check_token`, cookie/PII scrub, hosts-level tracker blocks → **implemented in 22-hardening**.

## Evidence map
20 findings in `reports\`, raw evidence under `Downloads\claude-re\` (asar unpack, VHDX extracts in `evidence-sandbox\`, umber-finch payload + Symbolic Software field map, Sentry queue, LevelDB caches). ⚠ `Roaming-Claude\` holds live tokens/email — scrub (script in hardening pack) before sharing anything.

---

# MOBILE ADDENDUM (Android, `claude-re-android` reports A01–A06)

Same company, different OS, different trade-offs. 76,662 smali files disassembled; findings merge into the same thesis.

## What changes on mobile
| Layer | Mobile reality | vs desktop |
|---|---|---|
| Behavioral harvesting | **Structurally absent** — no AccessibilityService, no IME, Datadog replay artifact not compiled, zero `onAccessibilityEvent` in 76k files | umber-finch twin does **not exist** mobile-side |
| Device check | **Same `organizations/{org}/device_check_token` endpoint** — but implemented as TEE-attestation: `android_binding_key_in_tee`, enroll-chain, **`mobile_ccr_per_message_attestation`**, self-heal, `ccr_mobile_sessions_watch_kill_switch` | harvesting vs *accountability signing* — same control plane, different payload philosophy |
| Fraud | **Sift Science** endpoint + Play Integrity + root roster | desktop: Arkose/hCaptcha |
| Adtech | **No GAID, no pixels** in-app | desktop: Floodlight/Meta/Stripe/LinkedIn |
| Content | Dictation = server STT (`api/ws/speech_to_text/voice_stream`, Opus; offline STT = placeholder flag); voice sessions = **retained recordings** (share-consent ACCEPT/DECLINE, replay, delete-all) | desktop Watch/Record analog |
| Financial | Plaid SDK; 🔴 **`plaid_id_owner_token` + `claude_owner_token` plaintext in `app_prefs.xml` — a file in the cloud/adb backup include-lists**; `allowBackup=true` | no desktop analog found |
| Transport | 🔴 **Zero certificate pinning** (config + DEX confirmed) — OAuth/bank/self-update all MITM-able with rogue CA | desktop similar; mobile self-update via `releases.claude.com` |
| Authorization | 🔴 **`approve_by_voice` with ZERO speaker verification** (no voiceprint strings anywhere); `voice_allow_while_locked`; only guard `reports_device_lock` | desktop permission prompts at least require clicks |
| Agent surfaces | Cross-app AssistantBridge (exported, PendingIntent+UID-checked, partner-gated); wear:// sign-in relay; JS bridges = renderer-only (Office/PDF/AEC) ✔ | native-host analog |

## Unified thesis update
Desktop pattern: **collect more than you'd disclose**. Mobile pattern: **collect what the OS *can't* flag** — no keystroke logger (would need a11y grant), but retain voice recordings by default; no app scanner (needs QUERY_ALL), but keep bank master-keys in plaintext; no ad ID, but Sift + Integrity + TEE. Every aggressive choice is placed exactly where permission models *don't* watch. The mobile counter-evidence (no GAID, renderer-only bridges, no remote lib fetch, chat DB unbacked-up) shows deliberate precision, not negligence.

## Mobile kills/checks applied or available
APPLIED (audit-only): runtime permission state captured (no Health grants, mic last used 372 d pre-audit — A01 baseline).
AVAILABLE: per-app Google-One backup OFF (only user-side fix for the owner-token-in-backup issue), keep voice-approve OFF, deny mic when unused (`pm revoke`), re-verify after every `releases.claude.com` self-update. Runnable: `hardening\apply-mobile-hardening.ps1`.
RUNTIME PROOF (easy now): no pinning ⇒ mitmproxy + `adb shell settings put global http_proxy` catches `device_check_token`, Sift, `voice_stream` flights first-hand.
