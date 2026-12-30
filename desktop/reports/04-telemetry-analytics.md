# Finding 04 — Telemetry, analytics & crash reporting

**Severity: MEDIUM (volume + "essential" tier).**

## Analytics pipeline

- **Event count:** 1,391 unique event/log names compiled into the bundle (`desktop_*`, `cowork_*`, `ccd_*`, `device_*`, `$c_*`). Examples of granularity: `desktop_u…` stealth-relaunch markers, `desktop_account_switch {previous_accounts_signed_in, code_sessions_running}`, `desktop_accessibility_support_changed`, `desktop_browser_extension_switched`, per-keystroke-ish UI telemetry classes (`attention_mislabel`, scroll counters gated by `scrollCountersDisabledLatched`, mic-format queries gated by `skipMicFormatQueriesLatched`).
- **Batch endpoint:** `/api/event_logging/v2/batch` on the claude.ai backend (plus `/api/desktop/features` for GrowthBook-style flag assignment — this is how modules like umber-finch get toggled remotely).
- A second analytics lib string (`gameanalytics.com`) exists in a chunk — from a bundled JS lib (`index.chunk-bhoeg3ge.js`), no evidence of use; flag as false-positive candidate but worth a grep if you audit deeper.

## Crash reporting (Sentry)

- SDK: `sentry.javascript.electron 7.12.0`
- DSN compiled as a **placeholder**: `https://2f98127cbffe4740b1f767a2de77d23b@sentry.invalid/4507368973008896` — the real host is injected at runtime (`sentry.invalid` is deliberately non-resolvable, so a network-blocked copy cannot accidentally upload; the real DSN arrives via app config).
- Flags exist to kill it: `sentryDwocDropDisabledLatched`, `sentryHoldDisabledLatched`, `crashpadUploadLatched`.
- `Crashpad/` on this machine contains only `settings.dat`, `metadata`, `.native-upload-was-on` — **no dumps pending**.
- **On this machine:** `sentry/queue/` holds 44 envelopes; parsed: **40 × session heartbeat, 0 events, 0 breadcrumbs, 0 attachments**. Session payload = `{sid, init, started, timestamp, status:"exited"}` — an uptime/launch heartbeat tied to the DSN's project key. Heartbeats date back to at least 2026-11-28.

## "Essential telemetry" semantics

- A managed-configuration key `disableEssentialTelemetry` exists, readable **only from MDM profile (macOS plist) / GPO registry (Windows)** — normal users cannot set it.
- The umber-finch gate explicitly checks `!telemetry.disableEssential`, meaning the **in-app telemetry toggle does not cover umber-finch**; only the MDM/GPO `disableEssentialTelemetry:true` is respected app-wide.
- `config.json` has no user-visible "telemetry" key on this machine (UI toggle state likely lives in IndexedDB / per-org settings).

## Usage/metrics files at rest

- `plan-usage-history.json` — per-plan usage counters (2.6 KB)
- `rpm/<ACCOUNT>/<ORG>` — rate/diagnostics buckets keyed by **account UUID / org UUID**
- `desktop_ancient_journal_state` — analytics event for the "ancientJournal" flag (an experiment; `ancientJournal` appears in the persisted-state key list)

## Assessment

Volume is heavy but standard for an Electron product **except** that the anti-fraud module (Finding 01) is deliberately excluded from the telemetry opt-out and from crash-reporting visibility, which breaches the user's reasonable expectation set by the in-app toggle.
