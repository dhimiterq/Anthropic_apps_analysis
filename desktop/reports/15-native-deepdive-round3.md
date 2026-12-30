# Finding 15 — Native engine deep-dive round 3: umber blob, service surface, flags, landfill

## `umber-finch.bin` — format verdict
- 255,597 bytes, entropy **7.999 bits/byte** (maximally random), **no magic** (`rawf`/`fror` from my earlier pass were regex artifacts — they don't exist in either file; corrected)
- Starts `00 00 d1 e2 …` (4-byte BE length/version header is plausible); length is neither 16- nor 512-multiple ⇒ likely **length-prefixed, compressed, AEAD-sealed program** — but with the key compiled into the native module, this is **statically undecryptable**. Requires runtime instrumentation (hook `umber_finch_step` or memory-scan post-decrypt) to recover plaintext.
- **Correction:** no `umber-finches.bin` exists — that was a regex artifact in my earlier notes. Resources ship exactly **one** sealed payload: `umber-finch.bin` (SHA-256 `9F95CF52…3A08`, see F01).
- Native error vocabulary around `src\umber_finch\mod.rs` (adjacent CopyStore codes: `REFUSED_ROOT_OR_HOME`, `REFUSED_CLOUD_FOLDER`, `REFUSED_ONLINE_ONLY`, `REFUSED_NETWORK_VOLUME`, `REFUSED_STORE_INSIDE_FOLDER`, `REFUSED_TOO_MANY_FILES`, `REFUSED_GIT_*`, `SESSION_EXISTS`, `FOLDER_CHANGED`, `CORRUPTION`…) shows the fincher shares plumbing with the Cowork folder-sync engine — the payload operates on **folders/files sessions**, i.e., its "steps" act on disk state, not just attest-and-report.

**Bottom line unchanged:** server-flagged (`4002574122`, one of **879** numeric GrowthBook flags referenced in the JS) remote executable whose semantics are unknowable statically. The flag count itself means Anthropic can silently re-shape app behavior wholesale per cohort.

## Full native service surface (`lc()`/`G2t()` NAPI registry)
```
approvalHash artifactCopy artifactFolder cliFirstRun cliPatch configRead connectorAnswer
coworkArchive coworkDeletion designSystemFolder diagnosticsRead dispatchCensus
dispatchHistoryRead dxtArchive earlierSteps flowCaptureLook folderCheck folderTextScan
gitWork heavyWork(+ErrorCategory/Code) keyCheck keyConvert notebookCheck opalNewtPack
organizationDesignSystemFolder repositoryScan sandboxStatus scratchCarry sensitiveText
sessionExport settingsSandboxStatus simulator* (Accessibility|AppDates|DeviceSizes|Install|Step|Storage|Totals)
skillFolder spacesInventory sshCopyLines storageScan(+Lanes) systemCertificates
terminalScreen tombstoneRemove transcriptFind/Image/Read/Report treeWalk umberFinch
versionRun webPageText worktreeCopy
```
Verified benign/legit uses where checked:
- `transcriptRead` → mirrors `.claude/projects/*.jsonl` session transcripts for Cowork task folders (`outputs/`, `uploads/`, transcript beside them) — the app's own session store.
- `systemCertificates` → Electron `getCACertificates("system")` fallback for trust validation/**corporate-proxy detection** (heavyWork-scheduled, cached 5 min).
- `sensitiveText` → local DLP-style scan used before sharing files into sessions.
- `prefetchProcessPrivateMemory` → own-renderer OOM diagnostics only (F10).
- `simulator*` → iOS-simulator tooling for the "sim device" feature (Mac-only in practice).

## Telemetry & endpoint governance (corrects/expands F04/F07)
Settings-level network policy toggles: `disableAutoUpdates`, `disableEssentialTelemetry`, **`disableNonessentialTelemetry`**, `disableNonessentialServices` — the app has a built-in **endpoint allowlist UI** grouped by purpose.
- "Essential telemetry" = `POST /api/landfill/desktop/` (**crash intake**, `https://claude.ai/api/landfill/desktop/v1`, 5-min/30-s batching, "our crash intake has not taken a na[me]") + **`datadog-rum`** endpoints.
- Nonessential = Segment analytics (F04) + feature services.
- Windows launch-context telemetry `desktop_windows_launch_context` fires per start incl. whether the **startup task** launched the app (`started_by_startup_task`) — startup task exists only if you opted in (`runOnStartupSwitchUsed`); none registered here (schtasks clean).

## chrome-native-host.exe ("Claude Nest")
Rust binary, product string **"Claude Nest"**, registers the `claude-mcp-browser-bridge-<id>` native-messaging host + presence marker under `%LOCALAPPDATA%\Claude\Logs`. (`WebTrellis`/`webcontrol` were earlier regex artifacts — absent; corrected.) Dormant here: no manifest registered.

## VM support probe
`yukonSilver` = the VM feature-support gate: evaluated at startup, reported via `lam_feature_support_evaluated{feature:"yukonSilver", status, unsupported_code}`; backdoor env `CLAUDE_E2E_ASSUME_VM_SUPPORTED` exists for E2E tests. With `CoworkVMService` disabled, status will report `unsupported` — telemetry-only, no functional loss for chat/use of the desktop app itself.
