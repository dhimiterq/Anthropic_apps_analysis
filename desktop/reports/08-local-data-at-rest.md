# Finding 08 — What the app actually stored on THIS machine (data at rest)

Evidence of the app's real footprint on this host, from `Roaming-Claude/`, `Local-Claude/`, `ProgramData-Claude/` copies.

## Identity & usage (linked to your account)

- `config.json`: account/org UUIDs (`lastKnownAccountUuid`, `lastActiveOrgUuid` = `<ORG>-…`), `first_launch_at`, `version_first_launch`, updater state, `hostGitConfinedInstall`, `runOnStartupSwitchUsed`, oauth token cache (**tokens stored here — sensitive**, treat the `Roaming-Claude` copy as containing live credentials: `oauth:tokenCache`).
- `plan-usage-history.json` (2.6 KB) — plan usage counters.
- `rpm/<ACCOUNT-UUID>/<ORG>-…` — buckets keyed by **account UUID → org UUID**.
- `ant-did` — anonymous device/install directory id.
- `cowork-enabled-cli-ops.json`: `{"ownerAccountId": "<ACCOUNT>-…"}`.

## Telemetry actually queued

- `sentry/queue/` — 44 envelopes → **40 session heartbeats only** (sid + timestamps + `status:"exited"`); **zero error events, zero breadcrumbs, zero screenshots/attachments**.
- `sentry/dump-organizations.json` — `["<ORG>-…"]` (org id attached to crash context).
- `Crashpad/` — 3 files, **no crash dumps**.

## Modules that did NOT run here (absence evidence)

| Module | Artifact it would create | Present? |
|---|---|---|
| umber-finch (F01) | `umber-finch` / `umber-finch-3` config stores in userData | ❌ none |
| DeviceRegistry (F02) | `ant-device-registry.json`, `ant-device-key-generation.json` | ❌ none |
| Cowork VM | downloaded bundle (`rootfs.img`, "yukonSilver") | ❌ never downloaded — logs repeat `yukonSilver not supported (status=unsupported)`, `rootfs.img missing` |
| Browser extension bridge | `HKCU\…\NativeMessagingHosts` manifest | ❌ absent |
| d129 keyring device id | safeStorage blob in config store | ❌ none |

Older log (`cowork_vm_node.log`, Jan 2026) shows a stale reference to `AppData\Local\AnthropicClaude\app-1.1.673` (an old Electron-build install layout) — legacy from a previous app channel, folder now gone.

## Notable history in logs (`Local-Claude/logs/main*.log`)

- 51 MB of main-process logs retained since installs — these record window/tab URLs opened inside the app (chat slugs), MCP servers used (`mcp-server-altium.log` etc.), SSH attempts (`ssh.log`). The **chat content itself is not stored locally**, but *which conversations you opened and when* is derivable from these logs. Wipe them if sharing this copy.

## ⚠ Handling warning for the copied evidence set

`Downloads\claude-re\Roaming-Claude\` contains: `Network/` cookies, `Local Storage` leveldb (may include session material), `oauth:tokenCache` in `config.json`, and `Local State` (encrypted-key material). **Do not upload this folder anywhere** — scrub or keep it offline.
