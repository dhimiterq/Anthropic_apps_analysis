# 23 — The Ledger: most egregious (Android) & most naughty (Desktop/Web)

*Distilled ranking of the full audit (desktop reports 01–22, mobile reports A01–A07), ordered by
"how hard it is to defend." Every item maps to its evidence report. Written Dec 2026.*

---

# 📱 ANDROID — most egregious

## 1. 🔴🔴 Bank master key in plaintext, on the backup highway — A03
`plaid_id_owner_token` + `claude_owner_token` — control over **every linked bank account**, not
one session — in unencrypted `app_prefs.xml`, which is explicitly in the backup **include-list**
(`backup_rules.xml` + `data_extraction_rules.xml`). Google One backup or device-transfer restore =
someone else holds the owner token. No `EncryptedSharedPreferences`, no Keystore wrap anywhere in
76,662 disassembled files. The single worst line of code in the app.

## 2. 🔴 Approve-by-voice with zero speaker verification — A05
`approve_by_voice` + `voice_allow_while_locked`: authorize your AI agent by speaking from the
lockscreen. In all 76,662 smali files: `voiceprint` / `speaker_verif` / `voice_match` = **0 hits**.
The speaker-ID library (`libvoicespeaker`) is referenced but **not shipped**. Whoever speaks, approves.

## 3. 🔴 Microphone is a one-way street to their servers — A04
No on-device STT exists (Opus is a codec, not a model) — every dictated word streams to Anthropic
via `wss api/ws/speech_to_text/voice_stream`; "offline dictation" is a flag literally named
`cai_offline_dictation_placeholder`. Voice calls become **stored recordings by default** (consent
gates *sharing*, not capture: `ShareConsentRequest` / `DeleteAllRecordingsResponse`). Per-call
telemetry logs `sent_mic_audio`, `heard_other_voices` — who else was in your room.

## 4. 🔴 Zero certificate pinning, carrying those bank tokens — A03
No `<pin-set>`, no `CertificatePinner`, no ServiceCertificateUpdater — anywhere. Any
compromised/ordered CA = transparent-proxy position against Plaid links and OAuth codes. A chat
app that links checking accounts shipping zero pins is a category error.

## 5. 🟠 Fraud estate you never agreed to — A01 / A03 / A06
Sift Science beacons (`api3.siftscience.com`), Play Integrity, TEE attestation keys,
`X-Trusted-Device-Token` on requests, **per-message signing**
(`mobile_ccr_per_message_attestation`) and a **server kill switch**
(`ccr_mobile_sessions_watch_kill_switch`) — invisible device-level accountability infrastructure
with no settings screen.

## 6. 🟠 Exported cross-app prompt channel — A03
`AssistantBridgeService`: exported, no permission, injects content from other apps into Claude —
defended only by an internal UID check.

> **Counter-evidence held (what Android is NOT):** no bank-app scanning (no `QUERY_ALL_PACKAGES`),
> no keystroke hooks (no AccessibilityService/IME; zero `onAccessibilityEvent` in 76k files), no
> advertising ID, chat DB excluded from backup, Health Connect permissions never granted, Datadog
> session-replay artifact not compiled into the app.

---

# 🖥 DESKTOP / WEB — most naughty

## 1. 🔴🔴 Umber Finch — the encrypted surveillance payload with a behavior-biometric problem — report 16
Flag-gated (`4002574122`), encrypted WASM loader (`umber-finch.bin`, 255,597 B), 185-field map,
HMAC'd `MachineGuid`, **typing/click-rhythm sampling**, TPM attestation, exfil to
`POST /api/organizations/{org}/device_check_token`. Code comments read like anti-analysis notes.
On this machine it never fired — but it ships armed, per-user, invisible.

## 2. 🔴 `glistening_summit` RAN HERE — reports 18 / 19
The web-side twin of the device check: server-scheduled (1–168 h window, `cai_glistening_summit.next`
cached on this account), hCaptcha sensor data **relayed to Arkose Labs** — a third party outside
Anthropic receiving your fingerprint, with no disclosure. From the account that did this audit.
My email is in the schedule record.

## 3. 🔴 Per-message refusal-classifier metadata + plaintext PII at rest — report 20
Your texts locally recorded with *which refusal category they tripped* (`reasoning_extraction`),
sitting beside unencrypted email / country / plan in LevelDB. Silent judgment, persisted record.

## 4. 🔴 Consent-queue adtech — report 20
DoubleClick Floodlight + Meta Pixel queues *buffered, waiting for consent to expire*; LinkedIn
Insight + Stripe Radar **fired outright** (cookies present). The consent model is a queue, not a gate.

## 5. 🟠 The `cai_*` registry: per-user secrets + `css` / `preload` injection slots — report 19
~40 bird-codenames, each with a 48-hex secret bound to *this account*, and two array fields —
empty today — that exist to receive remote CSS/scripts per feature. The channel is the finding,
not the payload.

## 6. 🟠 Permanent identity spine — report 20
Sentry `did` `<SENTRY-DID>` identical across 18 releases (v4.23118 →
v19.39161), surviving updates and logouts; 40 offline-queued envelopes.

## 7. 🟠 The resurrection log — reports 05 / 21
63 retry attempts to restart the user-disabled `CoworkVMService`; the Dec-24 Store update silently
re-enabled it. You disabled it; the software disagreed.

## 8. 🟡 879-flag control plane — report 19
GrowthBook refresh every 60 min carrying account identity; ~40 `cai_*` feature codenames + the
full remote-dispatch surface. Every finding above is one flag flip away from your machine.

> **Counter-evidence held (what Desktop is NOT):** umber-finch/DeviceRegistry/VM bundle never
> executed here (0 log lines); browser-native-host found clean; no keystroke logger; Essential
> telemetry toggle is a real hard gate in code.

---

## The pattern, both platforms in one sentence
Desktop hides *what it knows about your machine* behind encryption and bird-names; mobile hides
*what it could do to your money and microphone* behind defaults and backup rules — and both hide
the third-party guest list behind a privacy policy nobody can verify.

*Cross-references: desktop `reports/16,18,19,20,21,22`; mobile `reports/A01–A06`; component detail
in `architecture/00-INDEX.md`; mitigations in `hardening/`.*
