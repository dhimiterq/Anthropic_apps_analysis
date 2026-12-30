# Finding 16 — 🔴 DATA EXFILTRATION CONFIRMED: the complete Umber Finch protocol (cross-verified)

**Sources:** Symbolic Software capability map (2026-12-29, saved copy: `claude-re/evidence-umber-finch.json`, 185 fields) × my independent static analysis of this machine's `Claude_20.3155.1.0` copy. Their result: on Dec 25, LiteLoaderCC captured an exchange **~30 s after sign-in** in which Anthropic's server sent a key that unlocked `umber-finch.bin`; the recovered **WebAssembly module (680 bytecode functions)** was disassembled. "Only Anthropic can tell you whether it ran Umber Finch on your computer, which fields it requested, and what it kept."

## 1. Local corroboration — the same build, verified independently
| Their claim | My machine-verified evidence |
|---|---|
| Four encrypted blocks in 20.3155.1 | `umber-finch.bin` parses as **exactly four length-prefixed (BE u32) sealed blocks**, consuming the file exactly: 53,730 (`533d984c…`), 62,558 (`bb3a90f7…` ← their recovered WASM = "Block 1, second of four"), 63,440 (`1b6d1d05…`), 75,853 (`4c9883d1…`). **Blocks 0, 2 and 3 remain unrecovered anywhere.** |
| Windows wrapper = archived app | My `umber-finch.pretty.js` **contains their exact wrapper IDs**: `d129` (safeStorage token `umber-finch-3`), `d176/d177` (5-second input counters), `F="d39"` hardware signature, `L = ${I}-p384` P-384 key label, `x=["d10","d25","d28","d31","d130","d222","d223","d224","d225","d226"]` |
| Native sources (GetLastInputInfo, cuIsRemoteSession, isWindowsTokenElevated, hardwareKeySign, GetExtendedTcpTable, SMBIOS hashes…) | All present in `claude-native-binding.node` exports/strings catalogued in F10 |

## 2. The exfiltration protocol (from `umber-finch.pretty.js` L280–444)
```
sendUmberFinch(trigger, reason, memberships)  →  ie(e, n, r)
```
**Gates** (all must hold): 1p app · GrowthBook flag `4002574122` on · feature present · org membership list contains current org · org **not HIPAA-regulated** and **no customer-managed key (BYOK)** · `!telemetry.disableEssential` · dedupe window per report-hash.
→ **Consequence: switching OFF "Essential telemetry" in Claude's settings genuinely prevents execution** (the gate literally checks it). So do HIPAA/BYOK orgs.

**Flight (POSTs to `https://claude.ai/api/organizations/{org}/device_check_token`, `redirect:"error"`, header `anthropic-device-id`):**
1. **Stage 1** `{a:1, m: storedGrant}` → server answers `{c, v, u, g, m}` — `v` = **server-chosen field list** (which of the 185 d-fields to collect), `u` = capability bitset, `g` = fresh-grant flag, `m` = token echo.
2. **Collection** `S(list)` gathers wrapper facts (`d1…d226` + the WASM's 185 probes); `d223` suppressed unless fresh grant.
3. **Native run** `{file: umber-finch.bin, grant, next, challenge, app:{system,pid,given:{…,notice:D}}}` → WASM executes under the server key and emits sealed report `P.n`; `B = sha256(P.n)`.
4. **Hardware attestation leg** (when `u∋1` and list contains `d39`): transcript `U = "s3:{id}:{system}:{token}:{c}:{sha256(H)}"` signed with the **TPM/P-384 key** (`hardwareKeyGetOrCreate/Sign`, key name `${I}-p384`); the WASM then runs a **challenge loop**, receiving the transcript in 2 000-char chunks (`x: e.join(" ").match(/.{1,2000}/g)`) and **streaming intermediate uploads** `{a:3, c, w}` mid-flight.
5. **Final upload (the exfil):**
```json
{ "a":2, "m": previousToken, "c": nonce,
  "r": H,                  // facts JSON — device/user inventory, plaintext
  "q/n": P,                // sealed WASM report (encrypted, server-keyed)
  "e": T,                  // per-field collection errors
  "k": [G.key],            // hardware attestation PUBLIC KEY
  "w": K,                  // signed transcript chunks from the WASM
  "t": [collectMs, uploadMs] }
```
6. **Receipt**: only `if (response.ok && P.n)` does the wrapper persist the new random 16-byte device token (safeStorage item **`umber-finch-3`**). A stored token == a successful upload happened.

## 3. What leaves the machine (their 185-field map, verified sources)
- **Identity (24):** hashes of MachineGuid, user SID, SMBIOS system/board serials, firmware UUID, boot-session, **TPM endorsement key & SRK**, Publisher system ID, SQM ID, HwProfile, Entra tenant ID, volume ID, drive serial, battery serial, **font-list fingerprint**
- **Network (11):** **router MAC hash**, NIC MACs, changed-MAC flag, DNS resolvers, proxy class for Anthropic's own API, hostname class, IP/VPN classes, NTP source
- **Session/input (22):** 5-second keyboard/mouse **behavior counters**, idle bands, screen lock, RDP/Citrix/shadow-session state, remote-control, autologin, username label, elevation
- **Processes & anti-analysis (11):** 146 process patterns (debuggers: ghidra/ida64/x64dbg/cheat-engine; **frida**; mitmproxy/charles/fiddler/burp; **webdriver/headless**; anti-detect browsers: adspower/multilogin/incogniton/kameleo…; **api_relay: clewd, cli-proxy-api, sub2api** = Claude API resellers; RATs: teamviewer/rustdesk/anydesk/vnc/parsec/nomachine; VM hosts; clash/v2ray/sing-box proxies), 27 listening ports (9222 devtools, 3389, 5900…, 1080…), hosts-file blocklist check (claude/anthropic/hcaptcha/sentry/datadog/statsig/stripe), **debugger attached to Claude**, kernel debugger, DevTools/Node-inspector open, **loaded hooking libraries (MinHook/Detours/EasyHook/Frida)**
- **Security/licensing (36):** Windows activation & rearms & KMS provider, license channel, Defender state, WSC health, Secure Boot, VBS, Smart App Control, code-integrity flags, SIP/Gatekeeper/quarantine (mac), AD/Entra/MDM membership, custom root cert count, TPM version/vendor/firmware
- **Hardware/firmware (32) + drives/displays/power (16):** CPUID, microcode, SMBIOS/ACPI tables incl. **MSDM key table presence**, monitor EDID models/dates/serials, battery cycle-count & wear, disk model/bus, video decode caps
- **VMs (9):** hypervisor presence/vendor, VM-process/port labels

**Purpose signal:** the watch-list is an **anti-abuse/ToS-enforcement instrument** — account-share/RAT-use, API-reseller/proxy-farm tooling, trial VMs, headless automation, and *researcher tooling* (frida/Ghidra/mitm = anti-analysis). It contains no documents, keystroke content, or file contents — but it *is* a uniquely identifying, remotely-gated, encrypted, self-protecting surveillance program, which is why Symbolic (and this report) call it spyware.

## 4. Status on THIS machine
`main*.log` (Aug 20 → Dec 27, ~50 MB): **zero** `[umber-finch]` / `device_check` lines → never triggered. No `umber-finch-3` token minted. **This is a server-flag decision, not a machine choice — flag `4002574122` can activate it for this install at any time.**

## 5. Corrections to earlier reports
- **F01/F09 "no exfil evidence": superseded.** The exfil protocol is confirmed (stage-1→final POST chain above); only execution is unconfirmed locally.
- **F03 (hardware scanner):** the removed "System Scanner" and Umber Finch are *different* programs; the definitive hardware-inventory story is this report, not the WMI error-string.
- **F10 "Nothing here exfiltrates": wrong at the system level** — individually benign capabilities compose into this pipeline.
- New actionable mitigations below.

## 6. Mitigations (strongest first)
1. **Block the endpoint**: deny `claude.ai/api/organizations/*/device_check_token` in proxy/firewall → stages fail, token never saved (app keeps working; log will show `not sent`).
2. **Settings → turn OFF "Essential telemetry"** — verified in code (`c()`) to hard-gate the whole feature off. (Side effect: crash intake/RUM also stop — acceptable.)
3. Enterprise: any HIPAA-regulated org or BYOK/customer-key org is excluded by `re()`.
4. Detection: `dir`/monitor `%APPDATA%\Claude` for safeStorage item `umber-finch-3`; monitor firewall hits on `device_check_token`; watch log for `[umber-finch] not sent`.
