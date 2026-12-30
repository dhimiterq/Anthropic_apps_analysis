# Finding 10 — `claude-native-binding.node`: syscall-level Rust native module (the real engine)

**Severity: HIGH capability / MEDIUM abuse-potential.** 15.4 MB NAPI addon (`asar-app/node_modules/@ant/claude-native/`), Rust, built with napi-rs. PDB path: `claude_native.pdb`. **This is where the sensitive work actually happens** — the JS layer is mostly orchestration.

## Source modules recovered (panic strings → Rust paths)

### Anti-fraud & attestation (confirms Finding 01 natively)
- `src\umber_finch\mod.rs`, `src\umber_finch\steps.rs` — **the umber-finch payload interpreter runs natively** (`umber_finch_ask/now/step` NAPI exports)
- `src\hardware_key\mod.rs` — P-384 hardware keys; provider string list `pin|tpm|fac(ial)?|vc|totp|secret|token` (`-p384`, `ftpm` = firmware TPM); `hardware_key_platform_type`
- `src\user_dpapi\mod.rs` — **Windows DPAPI** secret storage
- `src\trusted_roots.rs`, `readTrustedRoots` — cert-pinning store

### Direct-syscall table (anti-hook / anti-EDR-visibility pattern)
Strings pair operation names with raw NT exports: `registryNtOpenKeyEx`, `clipboardNtUserGetClipboardData`, `hookNtUserOpenClipboard`, `open_processNtCreateThreadEx`, `create_processNtTerminateProcess`, `protectNtSetInformationVirtualMemory`, `alpcNtAlpcConnectPortEx`, `lockNtAlpcSendWaitReceivePort`, `map_fileNtMapViewOfSection`, `ioctlNtDeviceIoControlFile`, `query_systemNtQueryInformationProcess`, `get_messageNtUserGetMessage`, `send_messageNtUserCallNextHookEx`, `pollNtDelayExecution` …
→ The module resolves **Nt\* system-service stubs itself** instead of calling normal Win32 APIs. Legitimate motivations exist (reliability, sandbox-proofing), but the side effect is that **security products hooking win32u/kernel32 cannot see these operations** — the same technique class EDR flags as direct-syscall evasion.

### Input synthesis & automation — "SableOtter" (`src\platform\win32\sable_otter.rs`, `src\input\enigo_wrap.rs` using the `enigo` crate)
Exports: `sableOtterStart/Stop`, `claim_focus`, `paste`, `report_taps`, `set_keys`, `read_window`, `magnified_part`, `screen_reader_running`, `mute_others`, `announce`, `swallow_off`, `last_result_before_caret`.
→ Full keyboard/mouse injection + window text extraction + **clipboard paste** + screen-reader output interception ("announce", `watch_voiceover` pairs with it). This is the Computer-Use engine.

### Recording & voice (`src\platform\win32\watch_recorder.rs`, `watch_voiceover.rs`) — see Finding 11

### Process/system introspection
`read_process_tree`, `end_process_tree`, `get_process_lineage`, `listProcessGroups`, `readConsoleClients`, `process_prefetch.rs`, `process_floor.rs`, `package_processes.rs`, `src\event_log.rs`, `src\share_blocks.rs`, `short_path.rs`, `tree_walk.rs`, `clone_dir.rs`, `compressed_copy.rs`, `file_lock.rs`
→ **Capability**: full process-tree/lineage inventory. **Observed use**: supervising/reaping its *own* process groups for the terminal/SSH host feature (`end_process_tree`, `"reaped"`), not fleet-wide inventory. No evidence of process lists being uploaded.

### Memory reads — careful nuance
`prefetch_process_private_memory` exists… **but its only call site passes `e.webContents.getOSProcessId()` — Claude's own renderer PID** (`desktop_ccd_main_view_prefetch` analytics; OOM diagnostics with `oom_kind`, `heap_range_state`, `deadline_turned_off` breaker). Self-process only. Not credential stealing.

### Self-protection
`crash_handler.rs`, `stall_watch\mod.rs` + `unwind_x64.rs` (native watchdog w/ stack unwind), `own_memory.rs`, `own_thread.rs`, `guards.rs`, `code_signature\mod.rs` (signature checks).

## Assessment
Nothing here *exfiltrates* — but the module gives Claude Desktop capabilities equal to an accessibility/RAT hybrid: raw-syscall registry+clipboard+process access invisible to API-hooking EDR, full input injection, window reading, screen capture (`capture\wgc.rs` = Windows.Graphics.Capture, `gdi::print_window`), and mic PCM. All gated behind app-level consent, and umber-finch natively executes an **encrypted, server-supplied program** — a remote code path whose contents are unknowable without runtime instrumentation.
