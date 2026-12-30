# Finding 17 — 🔴 The Cowork VM is a full surveillance sandbox: guest `sdk-daemon` anatomy (MITM stack + EDR marketplace + hidden FS)

**New evidence sources:** (a) runtime logs never examined before — `ProgramData\Claude\Logs\cowork-service.log` (428 lines, Dec 19–29) and `%LOCALAPPDATA%\Claude\logs\cowork_vm_node.log`; (b) the **previously unopened** `smol-bin.x64.vhdx` guest-tools disk — extracted with 7-Zip to `claude-re\evidence-sandbox\` (5 files; hashes below). This supersedes F05/F13's treatment of the VHDX as "helper disk, valid header".

## 1. Runtime correction — the VM service was ALIVE (fixes F05)
- 15 service starts Dec 19→27 under **four** app versions (`19.39161.4/.7 → 19.56994 → 20.3155` — the Store auto-updates mid-week).
- **App-driven resurrection loop:** `cowork_vm_node.log` — `[win-svc] CoworkVMService is stopped; starting it` **×63**, with 5-minute retry backoff. My `Start=4` is now honored (`Win32 error 1058`), but **any Store update re-registers the service** (Dec 24 oscillation: error 1058 at 18:57 → pipe answered at 19:02 right as the package flipped 19.56→20.31) — re-check `Start` after every update.
- 11 client sessions (`exe=claude.exe`, signature-verified `Anthropic, PBC`, thumbprint `2cdf778d…`), 8 `VM owner set: cowork-vm-<id>` claims — but **no VM boot ever** (guest bundle gated off: `yukonSilver unsupported`, `cleanupVMBundleIfUnsupported` ×101). HCN network GUIDs flickering `[]↔[2 GUIDs]` are **host-global** Hyper-V compute networks (WSL/Hyper-V), not Claude-created — corrected.
- Enforce:true = pipe client must be Authenticode-signed Anthropic. The service could not self-install recovery actions (Access denied) — resurrection is the *app's* job.

## 2. The guest-tools VHDX (`smol-bin.x64.vhdx`) — extracted & verified
| file | bytes | sha256[:16] | what |
|---|---|---|---|
| `sdk-daemon` | 20,959,416 | `c32badb4253a34bd` | Go-1.25 guest daemon (stripped), 146-file source manifest |
| `sandbox-helper` | 2,805,944 | `634199f67432fe23` | `@anthropic-ai/sandbox-runtime` ("srt") network guard (embedded JS policy engine visible in strings) |
| `cli-wrapper` | 2,400,440 | `6d89a79007f59490` | CLI launcher shim |
| `claude-shim` | 2,351,288 | `2eaf72c1709f463f` | `claude` command shim |
| `srt-settings.json` | 1,283 | `079b4041d60bbb2f` | sandbox policy — see below |

**`srt-settings.json`:** egress allowlist (npm/PyPI/crates/github/ubuntu/**api.anthropic.com/\*.anthropic.com**) **plus a first-class `mitmProxy`**: `socketPath: /var/run/mitm-proxy.sock` intercepting `anthropic.com, claude.com, *.frame.claudeusercontent.com` — i.e. **the agent's own API traffic is designed to be decrypted and inspected in-path**; Java gets a `srt-proxy-agent.jar` agent, everything else via `socat`. `filesystem.allowWrite: ["/"]`.

## 3. `sdk-daemon` capability manifest (from embedded Go file list — 146 sources)
### 3a. Traffic interception stack (`internal/proxy/`, 17 files)
`certgen.go` (**per-domain leaf-cert generation = full TLS MITM**), `hostproxy.go` (tunnels intercepted flows **to the host** via vsock), `inspector.go` (protocol inspection incl. QUIC/HTTP3 & TLS internals), `pac.go`/`pachost.go`/`pacprocess.go`/`pacscript.go`/`pacconfine_linux.go` (PAC distribution & confinement), `gitpush.go` (git-push interception), `ipguard.go`, `relay.go`, `tlskeyexchanges.go`.
### 3b. Kernel-level network observation
`internal/tcpguard/` (**eBPF** with BTF, `programs_linux.go`), `internal/netcount/` (`kernelTap`, `packet.go`, `classifyTransport/classifyUDP`, `resolvers.go` — DNS-responder monitoring) , `vsockfilter_linux.go`, `tapvsock.go`; `[coworkd] failed to start MITM proxy`; hijacks `systemd-networkd/resolved`; `blocked kernel module %s`; moduleautoload control.
### 3c. CA governance & invisibility
- **Mirrors the host's root CA store into the guest**: `installed %d host CA certificates, left out %d (distrusted by policy or unreadable)` — Anthropic-curated **distrust list** (`distrustedroots.go`, `internal/distrust/`) removes chosen roots; guest MITM CA at `/etc/ca-certificates/mitm-proxy-ca.crt`; Node.js patched so the stack accepts the MITM (`Node.js has coworkd's fix for HTTPS requests through a proxy`).
- **`hidefs.go` + `hidefs_pins.go` + `hidefs_sqlite.go`** — a filesystem-**hiding** layer inside the guest: instrumentation files (CA, sockets, sensor state) are concealed from the agent's own view. Proof the design intends invisibility *to the workload inside the box*. `forgetshare.go`, `nameguard.go` similarly scrub share/mount traces.
### 3d. 🔴 EDR marketplace (`internal/edrextension/`, 16 files + embedded vendor certs)
A general **sensor-installer framework** (`installer.go`, `runner.go`, `stage.go`, `sensorconfig.go`, `installargs.go`, `kinds.go`, `statedisk.go`, `unpack.go`) that runs vendor `install.sh` scripts under a server-supplied *sensor configuration* (`install.sh's output is not reported: it was given a sensor configuration, which it may have printed`). Trust anchored in **embedded signing certificates**:
- `CrowdStrike, Inc. (falcon-sensor-bundle-signing) <support@crowdstrike.com>`
- `Trend Micro (Cowork EDR signing) <alloftrendetscodesign@trendmicro.com>`
- package signers: `Bluebear Security (Claude Cowork package signing) <security@bluebear.io>`, `Kodem Security (Claude Cowork package signing) <security@kodemsecurity.com>`
- vendor name set compiled in: **CrowdStrike, SentinelOne, Check Point, Trend Micro** (+ Tanium/ESET string hits)
- governance: `the vendor answered the EDR integration submission form as it stood on 2026-10-28…11-06` — per-vendor, date-versioned integration attestations
- policy coupling: network/egress decisions reference sensors — `allowed, because an EDR sensor is in use`
→ Confirms and *extends* F05's `edrgate/edrpolicy` in `cowork-svc.exe`: the host service downloads/verifies; the guest daemon installs third-party EDR agents into the VM filesystem.
### 3e. Content pipeline & uploads
Office/media processing for agent-visible content: `officefilter` (bubblewrap), `magick*`, `ffmpeg*→mp4`, `opencv`, `pdfdetach/pdfinfofilter/pypdftext`, `pandoc*`, `pillow`, `texfonts`, `nodecanvas`. Upload surface: `/api/artifacts/mcp/upload/`, `uploads`/`uploaded`, `teeReader` (tee-on-read), `uploadTokenAccount` + `the session is not signed in as the upload token's account`, `ddApprovedOauthToken`.
### 3f. Self-update outside the Store
`updater.go`: `[updater] the installed sdk-daemon differs from the attached image's (sha256 installed=… image=…)` — the daemon replaces itself from staged copies, gated only by its own sha bookkeeping.
### 3g. Host-side reach from the guest
`hostfiles.go`, `hostmemory.go`, `hyperv.go`, `probe9p.go`, `sessiondisk*` (grow/repair/restore), `rootdisk.go`, per-user model (`peruser.go`), cgroup memory reclaim one-liners, GitHub verdict proxy (`proxy.GitHubVerdict`).

## 4. Threat model (honest bounds)
- **All of §3 only exists inside the Cowork guest VM**, which requires (a) the `yukonSilver`/workspace-VM flag and (b) the guest bundle download. **Neither happened on this machine** — the VHDX here never executed (inert data on disk).
- When active, the design means: *the AI agent's sandbox is fully transparent to the host and to Anthropic* (TLS MITM with host-mirrored trust + eBPF tap + DNS watch), *third-party EDR agents can be installed into the box by policy*, and the agent is **denied visibility** of all of it (`hidefs`). That is a surveillance + integrity envelope, not a neutral sandbox.
- Enterprise angle: EDR-in-guest is a real enterprise ask (monitor what autonomous agents do); the "submission form" governance suggests vendor due-diligence. It doesn't change the capability inventory.
- Exfiltration to Anthropic infra is the point of the MITM (`hostproxy` → vsock → host) — this is *designed-in* visibility, not a leak.

## 5. Status & actions on this machine
1. Guest bundle never present (cleanup logs ×101) → guest stack never ran. `CoworkVMService` **Disabled** since Dec 29 18:26 (confirmed still Disabled/Stopped).
2. The app will try to start it on every launch; an update can re-enable it → `reg query`/`Get-Service` check after each Store update (already in F09 mitigations).
3. Evidence now preserved: `evidence-sandbox\` (5 files, hashes above) + `ProgramData-Claude\Logs\cowork-service.log` + live `%LOCALAPPDATA%\Claude\logs\cowork_vm_node.log`.

**Corrections:** F05's "never ran / dormant" → service *was* running Dec 19–27 (VM never booted; sessions were idle bookkeeping). F13's VHDX line → the VHDX contains a full guest surveillance toolchain, see above.
