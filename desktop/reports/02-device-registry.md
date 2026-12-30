# Finding 02 — DeviceRegistry: `MachineGuid` device fingerprint for "linked computers"

**Severity: MEDIUM-HIGH (privacy).** Located in `asar-app/.vite/build/index.chunk-5xh687h2.js` (module string `[device-registry]`).

## Behavior

1. Reads the Windows machine identifier:
   ```js
   readRegistryValues([{hive:"HKLM", keyPath:"SOFTWARE\\Microsoft\\Cryptography", valueName:"MachineGuid"}])
   ```
2. Derives a stable fingerprint:
   ```js
   machineId = HMAC-SHA256(key = MachineGuid.toLowerCase(), msg = "linked-computer:" + userId)
                 .hex.slice(0,32)
   ```
   The raw `MachineGuid` is never transmitted, but the HMAC is **deterministic per (machine, account)** — Anthropic can correlate two accounts as running on the same physical machine, and any re-install of the OS (new MachineGuid) changes it. It functions as a covert persistent device ID.
3. Assembles a registry payload (`DeviceRegistry`):
   ```js
   { deviceId,            // install UUID (00000000… rejected)
     machineId,           // the HMAC above
     platform: "win32",
     displayName,         // computer name
     registryRowId, registryRowIdSource,
     homePath,            // C:\Users\<user>
     installId }
   ```
4. Backed by a **TPM device-key system**: `ant-device-key-generation.json` in userData, key generation/rotation ("`[device-registry] device key rotated`"), `no_tpm` simulation path, server-time clock sync with clamping, and an analytics event `device_registry_key_probe` that reports **failed_reads / failing_seconds** of the hardware-key reads.
5. Related identity headers sent with **every** API request (function `Kkt`/`Jkt`):
   - `anthropic-client-app: com.anthropic.claudefordesktop`
   - `anthropic-client-version`, `anthropic-client-os-platform`
   - `anthropic-client-device-class`, `anthropic-client-total-memory-gb`
   - `anthropic-device-id` (from a device-id store, `URn(deviceId)`)

## When it runs

Only in the "linked computers" flow (remote control of this machine / SSH host linking — `cowork-device-dispatch`, `device-connected`, `trusted_device_sign_in`). Not triggered by ordinary chat use.

## On this machine

- No `ant-device-registry.json` / `ant-device-key-generation.json` in `%APPDATA%\Claude` → **never executed**.
- Consistent with the fact that Cowork VM / linked-computer features were never used here.

## Notes

- Unlike umber-finch, this identifier is at least *titled* ("DeviceRegistry", linked-computers), i.e., partially disclosed by feature context.
- The fingerprint uses a secret OS value as an HMAC key — the correct anti-abuse construction cryptographically, but from a user's standpoint it is still an unerasable cross-account device tag.
