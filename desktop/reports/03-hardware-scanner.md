# Finding 03 — Hardware-model scanner in telemetry "AdditionalContext"

**Severity: MEDIUM.** Located in `asar-app/.vite/build/index.pre.js` (preload/main bootstrap).

## Code (verbatim, minified context)

```js
var gb = { screen: true, deviceModelManufacturer: false };

function _b() { // Windows
  exec('powershell -NoProfile "Get-CimInstance -ClassName Win32_ComputerSystem | ConvertTo-Json"', …)
  // → { manufacturer, model }
}
function vb() { // macOS
  exec("system_profiler SPHardwareDataType -json", …) // → machine_model, manufacturer:"Apple"
}
function yb() { return process.platform==="win32" ? _b() : process.platform==="darwin" ? vb() : {} }
```

Collected:
- **Manufacturer + model** of the machine via a spawned `powershell.exe` running a WMI query
- **Screen**: primary display size × scale factor → `screen_resolution`, `screen_density`

These are attached as a Sentry/analytics **"AdditionalContext"** (`contexts.device`, tags, sdk merge semantics).

## Control

- Default in this build: `deviceModelManufacturer: false`, `screen: true`.
- Both are **remotely toggled by feature flags** — the exact mechanism (undisclosed WMI hardware query enabled by a server flag) that triggered the BleepingComputer "System Scanner" backlash. In this build the WMI scan code **is still present**, merely flag-off; it is not "removed", it is "disabled by default".
- A full installed-software sweep (`Win32_Product`, uninstall-registry walk, `Get-WmiObject`/`Get-CimInstance` for software) was **not found** anywhere in the bundle — that part appears genuinely gone. Only `Win32_ComputerSystem` is referenced (1 hit).

## Spawn-hygiene note

The app spawns a visible-capable `powershell.exe` child for this. On corporate endpoints this WMI + PowerShell pattern is a classic EDR detection signal — expect it to surface in SIEM alerts even though the intent here is benign-ish telemetry.

## On this machine

- Cannot be proven from logs alone whether it ran while the flag was previously on (no separate log line); but the data never left as Sentry *events* — only session envelopes are queued locally.
- Windows Security Audit (4688) / Sysmon 1 would show it if enabled; none configured here.
