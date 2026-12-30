# Finding 13 — Companion binaries & containers

| Artifact | Verdict |
|---|---|
| `chrome-native-host.exe` (1.33 MB, Rust) | Native-messaging host. Strings: `chrome_native_host::presence`, **"Claude Nest"**, `claude-mcp-browser-bridge-<id>`, creates "a marker file for Claude Desktop" under `%LOCALAPPDATA%\Claude\Logs`. It logs to `LOCALAPPDATA\Claude\Logs`. No embedded origins/allowlists — the manifest (written by the app on extension install) defines which extension ID may talk to it. **Not registered on this machine** (see F06). Watch for the manifest key appearing after any extension install. |
| `smol-bin.x64.vhdx` (37 MB, valid `vhdxfile` header, region name begins `claude-v…`) | Small VM helper disk shipped in-app (bootstrap/tool carrier for the Cowork VM). Dormant while the VM service is disabled. Hash for baseline: compute `Get-FileHash` before/after updates. |
| `claude-ssh-broker/askpass/proxy.exe` (Rust/Go helpers) | SSH transport for linked/remote sessions (`ssh.log`). Consistent with the `powershellFirst` dialect code (F12). Dormant without linked computers. |
| `claude-make-data-folder.exe` | Creates the MSIX-permitted data dir (AppData redirect helper). |
| `claude_wer.dll` | Windows Error Reporting bridge — feeds `Crashpad/`. Only 3 files in Crashpad here, no dumps (F08). |
| `resources/office365-mcp/office365-mcp-stdio.mjs` + `msal-node-runtime.node` | Microsoft 365 MCP server (MSAL auth). Its `defenderSystemScan*`/MDM enum reads are **your tenant's Intune policy objects** (M365 admin data), not local system scans — but note: when signed in to O365 MCP, Anthropic's server-side model can *request* those tools; treat as a data-access surface, enable only if needed. |
| `ion-dist.asar` (186 MB, 6,711 files) | Bundled web UI assets (`assets/v1/*.js`). No umber/device_check hits at path level; treat as claude.ai frontend snapshot. |
| `uv-runtime/` (Roaming-Claude) | Python `uv` runtime + `node-ca-bundle.pem` for code-execution artifacts. Sandbox tooling, no telemetry hits. |

**Net:** no C2 endpoints, no dropped-persistence binaries beyond `CoworkVMService` (already disabled). The browser bridge is the only component that gains new host reach by user action (extension install) — treat extension install as a security-relevant consent.
