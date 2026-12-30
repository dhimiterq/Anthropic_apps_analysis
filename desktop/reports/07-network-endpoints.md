# Finding 07 — Network endpoint inventory

All endpoints discovered in unpacked app code and native binaries.

## Anthropic first-party (claude.ai backend)

| Endpoint | Purpose |
|---|---|
| `https://claude.ai` (base) | API base for the 1p build |
| `/api/event_logging/v2/batch` | **Analytics batch upload** (1,391 event catalog) |
| `/api/organizations/{org}/device_check_token` | **⚠ umber-finch anti-fingerprinting channel** (Finding 01) |
| `/api/desktop/features`, `/api/desktop/`, `/api/desktop/linux/` | GrowthBook feature flags (remote module toggles) |
| `/api/landfill/desktop/v1` | Static asset path in `index.pre.js` (landfill = placeholder/copy service) |
| `/api/bootstrap`, `/api/account`, `/api/account/settings`, `/api/account_profile`, `/api/account_avatar_image` | Account/session |
| `/api/auth/*` (`exchange_nonce_for_code`, `verify_magic_link`, `logout*`, `sessions/list-active`, `session_reattest/webauthn/challenge`, `step_up/webauthn/…`) | Auth, WebAuthn device re-attestation |
| `/api/claude_cli/bootstrap`, `/api/claude_code/policy_limits` | Claude Code integration |
| `/api/desktop/session-host/license` | SSH/linked-computer session host licensing (Finding 02 path) |
| `/api/challenge_redirect`, `/oauth/device`, `/register` (RFC7591 dynamic client registration) | OAuth |
| `/mcp-registry/` | MCP extension marketplace |
| Request headers on every call | `anthropic-client-app`, `anthropic-client-version`, `anthropic-client-os-platform`, `anthropic-client-device-class`, `anthropic-client-total-memory-gb`, `anthropic-device-id`, `anthropic-client-device-link-intent` — **device class + RAM on every API request** |

## Anthropic infrastructure

| Host | Purpose |
|---|---|
| `sentry.invalid` (compiled placeholder DSN `2f98127c…@…/4507368973008896`) | Crash reporting; real host injected at runtime. Placeholder domain cannot resolve → extracted copy cannot leak |
| `claude.fedstart.com`, `https://claude.fedstart.com/claude-downloads` | FedStart (Gov/FedRAMP distribution) variant |
| `a.invalid/`, `f.a.k/e`, `dummy.dsn` | More build-time placeholders (safe-by-design for extracted copies) |

## Third-party CDNs (rendered-artifact code execution, not telemetry)

- `cdn.jsdelivr.net` (mermaid, chart.js, gridjs, pyodide), `cdn.tailwindcss.com`, `cdnjs.cloudflare.com`, `d2wy8f7a9ursnm.cloudfront.net` (bugsnag-adjacent libs), `chromewebstore.google.com`, `gmailmcp.googleapis.com` (Google Workspace MCP), DigiCert CRL/OCSP (cert validation inside native binaries), `gameanalytics.com` (string inside a bundled JS lib — **no call site found**, likely dead weight).

## Native binaries

- `cowork-svc.exe` and `chrome-native-host.exe`: **no outbound URLs at all** beyond DigiCert; `cowork-svc.exe` talks only over the local named pipe and HCS/HCN. The VM's HCN network was observed on the live machine as a single private HNS network (`c08cb7b8-…`).

## Notes

- No telemetry to non-Anthropic hosts was found in the app's own code paths.
- The privacy-critical endpoints are the first two: `/api/desktop/features` decides *what the app does next* (including enabling umber-finch), and `/api/organizations/…/device_check_token` receives the fingerprint payload.
