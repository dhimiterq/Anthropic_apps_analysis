# Finding 12 — Module sweep: skerry-burdock, SableOtter, release channels, stealth-relaunch, corrections

## `skerry-burdock` (flag `2657496517`, `index.chunk-30agdajf.js`)
A **server-"held" grants/trust-token module**, 1p-only:
- Org-scoped ("every-organization" or one org UUID from held flag `1374929024`)
- Maintains tokens with 24 h / 30 s / 10 s timing windows using **both wall clock and monotonic clock** (`re()` detects sleep/wake divergence)
- On account switch: `revokeAllNow(2500)` — "claude.ai's Settings, under Claude Code, can revoke what was held" ⇒ it **holds folder/app grants server-side** on your behalf and revokes them at hand-over
- `noteSkerryBurdockAccountBack` fires on every sign-in (alongside umber-finch's trigger — see `t4u`)
No endpoint observed in this chunk (grants flow through the main API). Behavior = convenience grants with remote custody; the *revocation UI being the only user control* is worth knowing.

## `sable_otter` (native, Finding 10) — product-name candidate
Given `windows_hello.rs`, `toast_setting.rs`, `spelling_cache.rs`, `jump_list.rs`, `frozen_taskbar.rs`, `windows_terminal.rs`, `mac_launcher.rs`: "SableOtter" is most likely the codename of the **desktop-integration/Computer-Use runtime** (Win32 automation helper), not telemetry.

## `ancientJournal` — CORRECTION: false positive
Earlier I flagged `desktop_ancient_journal_state` as a possible hidden activity journal. Refined evidence: in the config schema `ancientJournal` sits beside `releaseChannel` (value `"stable"`, enum `stable|beta|dev…`) and the code does `if valid(releaseChannel) … releaseChannel = ancientJournal` — it's the **internal name of the release-channel system**. The analytics event = channel changes. No data journal.

## `stealth-relaunch` (`index.chunk-5xh687h2.js`)
Updater quiet-restart machinery: writes a marker file (`stealth-relaunch`) in userData with **saved navigation history** (`navEntries`, `navIndex` — *which pages/tabs you had open*), z-order anchor window, flags `--refused-installed-package=`, `--reopened-after-update`, `--drop-administrator-rights` (drops elevation on relaunch — security-positive), `--relaunched-after-mode-change`. Benign UX, but note the **marker file persists your open-tab list in plaintext** in `%APPDATA%\Claude\stealth-relaunch` at quit time.

## `dsregcmd` — CORRECTION
`dsregcmd /status` appears **only inside a user-facing error hint string** for AAD broker failures ("See Event Viewer … or run dsregcmd /status"). The app does not execute it. False positive.

## `powershellFirst` / `stderrSieve` / `carriesEncodedPowerShell` (ccd SSH layer)
Part of the **SSH-dialect negotiation** for remote sessions (chooses pwsh vs bash shells, filters stderr, tracks `powershellGaveUp`). Defensive plumbing for cross-platform remote shells — no inline encoded-payload execution found. Note the app *can* run `powershell.exe ${C}` where `${C}` is a startup script it composes (seen in SSH broker helper scripts using reflection on internal `Console` handles — for handle redirection, not evasion).

## Other codenames catalogued (no findings yet, re-check after updates)
`yukonSilver` (VM bundle), `chicago/chicagoChoice` (CCD surface), `velvetFlame`, `quietOrchardApprovals`, `briskSamphire`, `amberTide/Tern/Thistle/Latch`, `hushedHeron`, `duskyPloverHosts`, `quiltedAcorn`, `goldenSycamore`, `opalNewt`, `goofyStar`, `frolickingQuilt`, `gentleQuince`, `violinPeg/-hole/-box/-tailgut`, `linenTower(Words)`, `skerry-burdock-call-off`, `dapperFinchLines`, `velvet_flame_row`, `refStore`, `edrgate words.go`.
