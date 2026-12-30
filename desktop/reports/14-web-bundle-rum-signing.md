# Finding 14 — Web frontend (`ion-dist.asar`, the claude.ai bundle inside the desktop app)

Extracted to `claude-re/ion-app/` (6,678 files, 191 MB). Endpoints are all first-party/MCP (google/slack/atlassian/asana/salesforce MCP gateways, `claude.ai`, `api.anthropic.com`, `assets.claude.ai`, `microsoft365.mcp.claude.com`, `claude.findahelpline.com`). CDN: jsdelivr/cloudflare. No third-party ad/tracker pixels surfaced at host level.

## Datadog RUM with **Session Replay plumbing**
`rumEncoder.worker-*.js` + config: `sessionSampleRate: 100`, `trackResources: true`, `trackLongTasks: true`, `defaultPrivacyLevel: "mask"`, **`sessionReplaySampleRate: 0`** in this build, `trackUserInteractions: false`, and:
- `startSessionReplayRecordingManually: true` when rate==0 ⇒ **recording can be started programmatically** ("session_replay_recording_manually")
- `sessionReplayCanvasRecording` + `session_replay_record_canvas` config exist (canvas pixels can be recorded)
- Encoder mode forces replay to 0 client-side (`"Session Replay is unavailable with the encoder-mode client; forcing sessionReplaySampleRate to 0"`) — replay data would be produced by the **worker** and gated by remote config

**Verdict:** full session-replay capability is bundled but **off (rate 0)** in this build. The server could flip it via config; `defaultPrivacyLevel:"mask"` and a `beforeSend` scrubber (`UnwithheldErrorTextDroppedError … rum_unscrubbable_dropped` — errors are scrubbed before send, dropped if unscrubbable) indicate real privacy engineering.

## Signed telemetry (web side of the TPM story)
Web code reports: `events_total`, `events_signed`, `kid_class`, `header_attached`, `signer_present`, `hw_attestation`, `hw_unavailable_reason ∈ {no_tpm, entitlement, native_missing, linux, key_state_unreadable, key_locked}`.
⇒ Usage events are **cryptographically signed per-session with a key id (`kid`)**; the desktop supplies the signer (native `hardwareKeySign`/`NCrypt`). This is anti-abuse event integrity (server verifies events weren't forged/replayed) — and it means your telemetry is *bound to your machine identity*.

## Device-check is also a web-side session killer
`device_check_unavailable`, `untrusted_device`, `toastUntrustedDevice`, `session_denied_or_missing` (HTTP 403/404/410), `device_check_${reason}` sign-in prompt states ⇒ **if server-side device verification fails, the web session itself is refused/ended**, with UI toasts. umber-finch (F01/F10) is the native half of this check.

## Misc notable hosts
`url-redacted.invalid` (privacy scrub placeholder in errors), `mcp.slack.com`, `mcp.atlassian.com`, `drivemcp.googleapis.com` etc. = OAuth MCP connectors (user-enabled surfaces), not default telemetry.
