# Finding 06 — Browser native-messaging host & Computer-Use app enumeration

**Severity: low on this machine; note the capability.**

## `chrome-native-host.exe` (1.33 MB, Go, in `resources\`)

- Purpose: the **native messaging host** for the Claude browser extension (Claude in Chrome). Browser extension ↔ desktop app bridge over stdin/stdout messaging, pipes (`\\.\pipe\…`).
- Static strings show **no URLs** except its own DigiCert cert chain; no registry harvesting (only 4 registry-ish strings, all logging-state like `HKLM: absent, HKCU:`); no powershell/wmic.
- Registration is via native-messaging manifests: `HKCU\Software\Google\Chrome\NativeMessagingHosts\<host>` and `Mozilla\NativeMessagingHosts`.
- **On this machine: neither key exists → the browser extension bridge was never installed/registered.** (The app can install it later with the `desktop_browser_extension_install_request` flow.)

What it *would* be able to do once registered: relay browser tab/DOM content to the desktop app (that's the product feature: "Claude in Chrome"). The host binary itself follows the native-messaging protocol; risk is the app-level data flow, not this binary.

## Computer-Use / TCC-style app permissions (`mainView.js`, `index.chunk-5xh687h2.js`)

- IPC surface `ComputerUseTcc_$_*`: `listInstalledApps`, `listOrgAllowedApps`, `listRunningApps`, `canAlwaysAllowApps`, `alwaysAllowAppsOnApproval`, `revokeGrant`, `openApp`, `getKeyFocusApp`, `getAppIcon`, `isAppIndexIncomplete`.
- Backed by an app index (Spotlight on macOS; on Windows presumably a Start-menu/registry app index).
- **All default-off** in the capability table found: `listInstalledApps:false, listAppsWithRunning:false, getAppIcon:false, listRunningApps:false, openApp:true, appScoped:false, getKeyFocusApp:false` — gated behind the same animal-flag experiment system (`dapperFinch`-family checks like `EP("dapperFinch", …)` → `{status:"unavailable"}` unless flagged in).
- When enabled, an **org-level allowlist** governs which apps Claude may control; grants are revocable (Settings → Claude Code).

## `computerBannedBypassAtLastRead`, `duskyPloverHosts`, `sharedBrowserByDefault`

Flag names only; indicate future/experimental browser & app-control behaviors under experimentation. Worth re-checking these names after each app update.
