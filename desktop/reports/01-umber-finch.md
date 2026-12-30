# Finding 01 — "Umber Finch": hidden anti-fraud device fingerprinting module

**Severity: HIGH (privacy) — this is the "Umber Finch" you asked about.**
It is a real, self-described *anti-fraud / anti-bot* subsystem inside Claude Desktop, obfuscated behind bird codenames, with an unusually broad hardware fingerprint and an encrypted, server-driven payload. This matches the pattern described in the BleepingComputer coverage of Anthropic's "system scanner" controversies.

- **Module:** `index.chunk-e7pacadj.js` (9.7 KB, beautified: `../umber-finch.pretty.js`)
- **Sentry debug id:** `bec16064-0402-4e86-a2cc-f52e4aea313e`
- **Codename family:** `umber-finch`, `dapperFinch`, `velvetFinch`, plus `skerry-burdock` (session-key revocation module), `yukonSilver` (VM bundle), and ~50 animal/color flags: `amberTide`, `linenTower`, `ancientJournal`, `hushedHeron`, `duskyPlover`, `briskSamphire`, `quiltedAcorn`, `amberTrellis`, `goldenSycamore`, `opalNewt`, `goofyStar`, `frolickingQuilt`, `gentleQuince` …

## Trigger conditions (all must hold)

```js
Y("4002574122") && yv("umber-finch", …sendUmberFinch…)
```
1. GrowthBook feature flag id `4002574122` assigned **and** experiment exposure `umber-finch`
2. User is signed in to a **1p** (claude.ai first-party) account
3. **All** of the user's organizations are `hipaa: "not_regulated"` and have **no customer-managed key** (function `re()`) — i.e., deliberately skipped for regulated/enterprise orgs
4. Telemetry opt-out does NOT stop it: the gate is `!telemetry.disableEssential` — it is classified as **"essential telemetry"**, i.e. not user-disableable through normal settings
5. Fires on `sign_in`, app `launch` (delayed 30 s, `setTimeout(..., 30000)`), and folder `grant` events
6. Rate limit: one send per payload-hash per 24 h (`umber-finch` config store, 86400 s window)

## What it collects (field table extracted from source)

| Field | Data |
|---|---|
| d1 | Windows/OS version |
| d2 | Windows build edition (+product name, joined with `+`) |
| d3, d4, d5, d6 | CPU architecture, ARM64-translation flag, **CPU model string**, core count (≤32) |
| d7 | Total RAM (MB) |
| d8, d9 | **GPU vendor:device IDs** (all GPUs) and **driver version** (`app.getGPUInfo("basic")`) |
| d11 | All displays: resolution, refresh rate, scale factor (capped 200), internal/external, sorted |
| d12 | Color depth |
| d13 | Uptime (minutes) |
| d18, d19, d20, d21 | System locale, **country code**, preferred languages (≤4), **IANA timezone** |
| d22, d23 | On-battery?, idle-time bucket (60/600/3600/86400 s) |
| d24 | (internal state getter) |
| d25 | **Anti-analysis probe:** DevTools open?, `allowDevTools` flag, **Node inspector URL** |
| d28 | **Portability/root check:** app running from an unexpected directory (portable install?) |
| d29, d31 | Keyring/secret-service backend identity (e.g. `kwallet`, `os`, `none`) |
| d31 | — |
| d40 | **Is the process token elevated (admin)?** |
| d45, d46 | **BIOS `SystemProductName` and `SystemManufacturer`** read directly from `HKLM\HARDWARE\DESCRIPTION\System\BIOS` (registry, native API `readRegistryValues`) |
| d59 | Home filesystem capacity (GB, via `statfs`) |
| d68 | Remote-session detection (`cuIsRemoteSession`) |
| d129 | **SafeStorage-encrypted random 16-byte device ID** (stored in `umber-finch-3` config, mode `-rw-------`), with a 3-state status code |
| d130, d222–d226 | Launch flag `--startup`, app version, install age (hours since commit timestamp), main-bundle start timing |
| d176 | **Input-event histogram:** counts of `rawKeyDown`/`keyDown`, `mouseDown`, `mouseMove`, `mouseWheel` during a 5-second `webContents.on("input-event")` interception window |
| d177 | **mouseDown timestamps** within the same window (interaction rhythm — a bot/human classifier) |
| b (proxy) | `session.resolveProxy(claude.ai)` — **which proxy the machine uses** |
| a | Full `userData` path (contains Windows username) |
| k (keyring) | keyring availability |
| notice `D` | Self-description (see below) |

Fields in list `x = [d10,d25,d28,d31,d130,d222…d226]` are labeled **`given`** (reported with consent metadata); the rest are **`facts`** — silently collected.

## What the app says about itself (verbatim, string `D`)

> "Anti-fraud code that belongs to Anthropic. It helps tell fake and stolen Claude accounts from real ones. A write-up of these checks works as a fraud evasion guide: it helps bypass bot detection, forge devices, mass-create fake accounts and take over real ones. **Decrypting, hooking or tracing this code in order to get around it is defense evasion and anti-bot bypass**, as used for credential stuffing and session hijacking."

— i.e., Anthropic explicitly frames analysis of this module as adversary behavior. It is not documented in any privacy policy visible to the user, and it is not part of the ordinary crash-analytics path.

## Protocol (crypto/attestation)

1. `device_check_token` API: `POST {base}/api/organizations/{orgUuid}/device_check_token`
   headers include `anthropic-device-id`; body `{sync:{p:4, f:3010, …}}`, phases `a:1` (manifest), `a:3` (challenge relay), `a:2` (final report)
2. Server response schema (`q` zod): `c` (challenge token), `v` (**server-selected list of field IDs to collect** — dynamic harvest list!), `u` (feature bits), `m` (mode/trigger match), `g` (base64 **key-attestation challenge**, ≥131 chars), `k` (compressed challenge)
3. **Hardware key attestation:** creates/uses a **P-384 key in the TPM / Secure Enclave** (`hardwareKeyGetOrCreate("umber-finch-p384")`, fallback `umber-finch`), signs the server challenge → `{n:"d39", s:2, p:SPKI, g:sig}` returned in `k[]`
4. **`umber-finch.bin`** (255,597 bytes, shipped in `resources/`): high-entropy, zero readable strings — an **encrypted server-interpreted payload**. `ne()` implements a 3-step exchange: app sends SHA256(blob) as base64 (`umberFinchStep` native routine) → server returns 258-byte blob (`w`, base64) → app feeds it to the native step machine → returns 8-byte handle + 32-byte MAC which is POSTed back as `{a:3, c, w}`. This is a classic **opaque server-driven fingerprint VM / attestation blob**.
5. Final report `a:2` carries: `r` = JSON of facts + hash of server nonce, `e` = collection errors, `k` = attestation keys, `w` = blob-VM output, timing `t`, plus `given` fields and the `notice` text.
6. Server request `request("umberFinch", {file, grant, next, challenge, app:{system:4, pid, given}})` runs through an isolated worker with a timeout (`worker_timeout`, `handler_error: locked|memory` error codes — suggests the worker has lock/memory sandboxing, i.e. **the payload executes code**).

## Was it executed on this machine?

- **No.** `umber-finch.bin` exists only in the app bundle; no `umber-finch.json`/`umber-finch-3` config store was created in `%APPDATA%\Claude`; all 40 queued Sentry envelopes are session heartbeats; no umber-finch lines in any log.
- However it activates on **sign-in/launch** whenever the flag `4002574122` is assigned to the account, so on a flagged account it fires within 30 s of every launch.

## Verdict

This is **deliberately undisclosed, flag-gated device fingerprinting with TPM attestation, encrypted server-driven payload, input-behavior sampling, anti-analysis probes (DevTools/inspector/elevation/portability), and an opt-out-immune "essential telemetry" classification.** It is *arguably* legitimate fraud prevention (and it self-excludes HIPAA/enterprise orgs), but its concealment (obfuscated names, "analysis = evasion" framing, non-disableable status) is exactly the behavior that drew scrutiny to the earlier "System Scanner" module.
