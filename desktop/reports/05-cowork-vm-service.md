# Finding 05 — `cowork-svc.exe`: VM service & embedded EDR-sensor deployment subsystem

> **⚠ CORRECTED by [17-cowork-vm-guest-surveillance.md](17-cowork-vm-guest-surveillance.md):** runtime logs show the service was **active Dec 19–27** (15 starts, 11 app sessions, app resurrection loop every 5 min, Start value re-set by Store updates) — "dormant" was wrong; the *VM itself* never booted. The VHDX beside it holds a full guest surveillance stack (MITM proxy, eBPF tap, EDR marketplace).

**Severity: informational-to-medium.** The service was audited statically from `WindowsApps-Claude/app/resources/cowork-svc.exe` (12.6 MB, Go, Go 1.25.14, modules under `github.com/anthropics/cowork-win32-service`).

## Service architecture (confirmed by strings + live logs)

- Runs as `LocalSystem` service `CoworkVMService` (display name "Claude"), binary in the **WindowsApps package** (this is why ordinary `sc`/registry edits need takeover — package-owned).
- Control channel: named pipe `\\.\pipe\cowork-vm-service`; **client signature enforcement** — only binaries signed `Anthropic, PBC` may connect (seen in `ProgramData\Claude\Logs\cowork-service.log` with thumbprint check and `Enforce: true`).
- Drives Hyper-V **Host Compute System (HCS)** + **Host Compute Network (HCN)** to run a per-user sandboxed Linux VM (`Boot mode: LinuxKernelDirect`, Plan9 shares, virtio, vsock-style consoles, idle-timeout teardown, `vmcompute.dll`/`computecore.dll`/`computenetwork.dll`).
- Has `install` / `uninstall` CLI (`handleUninstall`, "requires Administrator privileges").
- **No C2 URLs**: the only URLs in the binary are DigiCert CRL/OCSP (its own Authenticode chain). No powershell/wmic spawning (0 hits).

## The surprising part: an **EDR gate** (`edrgate` / `edrpolicy` / `pipe/edr_*.go` / `vm/edr_snapshot.go`, `vm/edr_state_disk.go`)

Symbol/source paths recovered from the binary:

```
cowork-win32-service/edrgate/{words,decide,guestpath,admission,share,installargs,policy,sensorconfig}.go
cowork-win32-service/edrpolicy/{hostpath,installargs,sensorconfig,vendorid}.go
cowork-win32-service/pipe/{edr_args_file_windows,edr_handler,edr_log_lines,edr_log_memory,edr_policy,edr_registry,edr_registry_value,edr_system_drive_windows}.go
cowork-win32-service/vm/{edr_snapshot.go, edr_state_disk.go}
```

Types/functions: `GuestRequest`, `SensorConfig.RevealConfig`, `InstallArgs.Reveal`, `VendorID`, `ServedShare`, `HostPath`, `PathRefusal(s)`, `VendorRefusal(s)`, `ArgsFault(s)`, `ConfigFault(s)`, `edrAdmission.Enforced`, `DecodeRegSZ`, `edrValueFromRegistry`, `edrStateDiskRequest`, `edrForwardError`, `json:"expectsSensorConfig"`, `json:"edrStateDisk,omitempty"`.

**Interpretation:** the VM guest may request host-side resources; before serving them the service consults an **EDR policy** — vendor-ID-keyed sensor configuration and installer arguments, registry values (REG_SZ decoded), system-drive gate, share-kind gate — and either admits, waits (`edrgate.Wait`), or refuses (`Refusal{Word, Detail}`). `edr_snapshot.go` + `edr_state_disk.go` attach a **state disk** carrying EDR sensor state into the VM.

This reads as: **Anthropic deploys (or prepares to deploy) a third-party EDR sensor inside the Cowork VM** ("sensor", "vendor", "install args", "state disk", "admission"), and the host service enforces policy about what the guest sensor may see (`HostPath` refusals, short-name/8.3 reserved-stem checks). It is *in-guest* monitoring infrastructure, **not** host monitoring — all host-side reads found are policy values under its own keys, and no software inventory/AV enumeration code exists in the service.

Caveats:
- Policy content is **data, not code** (parsed at runtime from files/registry supplied by the app); the exact vendor is not identifiable from the binary (`refStore`, `words.go` wordlists only).
- The whole subsystem is dormant when the VM never runs. On this machine the VM bundle was **never even downloaded** (see Finding 08).

## Service hardening notes for the analyst

- Service DACL grants full control **only to its own service SID** (`S-1-5-80-…`); even Administrators get read-only (`sc sdshow`), which is unusually paranoid and the reason `sc config` failed.
- Start type was disabled via `HKLM\SYSTEM\CurrentControlSet\Services\CoworkVMService\Start = 4` (registry edit, elevation required). The app cannot re-enable it without UAC; a **Store update can re-register it** — re-check after updates.
