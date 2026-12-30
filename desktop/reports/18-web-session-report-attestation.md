# Finding 18 — The web/browser side: server-orchestrated `browser_report`, WebAuthn re-attestation, hardware-vs-`software_shim` classification, hCaptcha `device_signals`

**Source:** `ion-app/` (web bundle inside `ion-dist.asar`), chiefly `assets/v1/ce8f0d266-BzrzpPbR.js` (session-report machinery) and login chunks. This complements F16: **the same `device_check_token` endpoint has a second, browser-native implementation** for users without the desktop native module.

## 1. `browser_report` — the web twin of Umber Finch (codename `glistening_summit`)
Flow (from `p7`/`xt`/`J6`/`Ms`):
1. Gate: capability `claude_ai_session`, top-level window, org membership, tab visibility, 15-min freshness, single-shot per flag. **If the client already advertises native capability `raven` (= desktop umber-finch present), this browser path is switched OFF** — one collector per device, either native or web.
2. **`POST device_check_token {browser_report:"ask", s:<isChrome>}`** → `{challenge, t}` (40–128-char base64url tokens; same shape as the native grant/challenge).
3. Collection: `device_signals` from the **hCaptcha sensor script** (loaded callable, 5 000 ms collection window, error taxonomy `load_failed`/`start_threw`, `setSource` hook). Chrome-brand sniffing (`userAgentData.brands` + `/Chrome\/(\d+)/`) decides extension-assisted path.
4. **`POST {browser_report:"send", challenge, …signals}`**.
5. **Reschedule: `every_h` from server (1–168 h, default 24) × ±20 % random jitter**, persisted in `localStorage` under **`cai_glistening_summit.next`** — another codename in the adjective-noun family (umber-finch, glistening-summit…).
→ **Third-party exposure:** hCaptcha `device_signals` leave to Arkose Labs' sensor endpoints (their standard device fingerprint), and Arkose's *proof* is echoed to Anthropic. This is data flowing to a third party from the Claude web client, gated by Anthropic's server.

## 2. WebAuthn session re-attestation (`/api/auth/session_reattest/webauthn/challenge`)
- Interceptor adds `&bound_hash=<sha256>` binding the challenge to session state.
- Server knows your registered credentials (`allowCredentials`); flows: `enrollment_required` (nag to add a passkey mid-session), `?via=k2&passkeys=true` returns the **passkey inventory: `credential_sha256`, `added_at`, `label`, `provider_short_label`** (i.e., which provider's vault — iCloud/Google/password-manager — your passkeys live in), `cannot_lock_vault`, and a `proved` attestation flag.
- Purpose: session-strength enforcement (device-bound credentials, kill stolen sessions) — but it also maps the user's authenticator hardware/portfolio to Anthropic.

## 3. `client_attestation` — attached to sensitive mutations (login, 2FA setup, join-org, invitations)
```js
{device_id, public_key: <SPKI b64>, public_key_signature, is_hardware_backed, reenroll}
```
and inside flows: `client_attestation:{…, device_signals}` (some calls deliberately strip `device_signals`).
Key-state probe classifies every machine: `{hw: "hardware_backed" | "software_shim" | "unavailable", reason: no_tpm|key_not_ready|…}` — **`software_shim` = software-emulated key = VM/farmed-environment detection**, feeding the same anti-fraud brain as umber-finch's `hw_unavailable_reason` (F14/F16).

## 4. Cloud-abuse proofs
Appeal/verification payloads carry `aws_proof / gcp_proof / azure_proof / gcp_max_projects` (+ console-origin check `*.console.aws.amazon`) — account-ownership checks for API-abuse appeals (corroborates umber-finch's api-reseller watchlist, F16 §3).

## 5. Smaller items
- **"Chalk"** = Claude-for-Education identity program: `ChalkVerification{Started,ModalOpened,Submitted,Failed}Event`, `chalk_teacher`, `chalk_district`, `chalk_teacher_revoked` — teacher/district verification flows with their own event types.
- `guarded_request:"anthropic:copy-image"` — copy-image-from-frame is tracked with outcome/error type (DLP metric for content leaving frames by clipboard).
- Browser extension IDs hardcoded: **public Claude extension `fcoeoabgfenejglbffodgkkbkcdhcgfn`**, **`antOnly` internal-variant `dngcpimnedloihjnnfngkgjoidhnaolf`**, third beta `dihbgbndebgnbjfmelmegjepbnkhlgni`; `excelAddInClientId`/`claudeBrowserExtensionClientId` wire Excel add-in ↔ extension channel.

## 6. Corrections (false positives this round)
- `/api/ip-addresses` = docs link about *platform* outbound IPs — not a collector.
- `hardwareConcurrency` uses = audio/wasm worker heuristics — not fingerprinting.
- `"screenshot"/"screen_steps"/"screen_ended"` in events = the **agent-session visual recorder** UI (MCP `server_screen_steps` artifact cards; watch/record media `ended` events, cf. F11) — not desktop screenshots from the web app.

## 7. Exfiltration ledger update
| Channel | Destination | Trigger | Contains |
|---|---|---|---|
| `browser_report` (web) | Anthropic `device_check_token` | server-scheduled 1–168 h, top-window, org-scoped | hCaptcha device signals, browser/Chrome attestation |
| hCaptcha sensor | **Arkose Labs** | same flow | full hCaptcha device fingerprint |
| `client_attestation` | Anthropic (login/join/2FA) | sensitive mutations | device key + signature + hw-vs-shim class |
| re-attestation | Anthropic | session lifecycle | passkey portfolio (provider, hashes, dates) |
| `event_logging/v2/batch` | Anthropic | every page (keepalive on unload) | UI/UX events, org uuid header |

**Status this machine:** web bundle ships in the desktop app and runs for *all* desktop users (it **is** the desktop UI) — the browser_report path fires only when native `raven` is absent (i.e., real browsers); desktop users are on the native (worse) path (F16). ~~No `cai_glistening_summit.next` key present~~ — **CORRECTED by Finding 19: the key IS present in `Local Storage\leveldb\038426.ldb` (account-scoped, next run 2026-12-28 18:06 UTC) — the web device check HAS run against this profile.**
