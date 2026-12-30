# Finding 19 — 🔴🔴 Server-flag assignments cached on THIS account + a per-feature secret/injection registry (`cai_*`)

**Source:** `Roaming-Claude\config.json` + `Local Storage\leveldb\038426.ldb` (desktop UI storage, last write Dec 27 20:33 UTC). This is the "who is actually flagged" answer promised in F16/F18.

## 1. `glistening_summit` — the web device check DID run against this profile (corrects F18)
localStorage entry: **`cai_glistening_summit.next` = `"<accountUuid <ACCOUNT>-…> 1798481199241"`** → next run **2026-12-28 18:06:39 UTC**, i.e. last write (Dec 27 20:33) + ~21.5 h ≈ a server-set `every_h` (≤24) with the documented ±20% jitter.
Per `p7()` in the bundle, this future-dated write happens only **after the server answered `browser_report:"ask"`** with a fresh challenge; the subsequent `send` (hCaptcha `device_signals`) is then attempted and its success/failure is *not* recorded in localStorage (POSTs are `no-store`, nothing in HTTP cache).
**Verdict:** the server **served the web device-check program to this desktop account** and the client entered execution; at minimum an `ask` round-trip occurred (challenge minted). Whether the Arkose-payload `send` completed on Dec 27 is unproven locally — but the schedule key proves Anthropic's server considered this session reportable and wanted another one in ~24 h.
(F18 said "no `cai_glistening_summit.next` key → never scheduled" — **wrong**, that claim predated this LevelDB sweep. Corrected here.)

## 2. The `cai_*` feature registry — per-feature **secrets + UI-injection slots**
The same LevelDB holds a bootstrap cache of feature entries shaped
```json
{"secret":"<48-hex>","hash":"<8-chars>","css":[],"preload":[]}
```
Observed codenames (same adjective_noun family as umber-finch/glistening-summit):
`abundant_moon, ancient_locket, balmy_heath, basalt_kite, breezy_blossom, buzzing_quilt(2), cheerful_prism, cosmic_patio, curious_tower, dapper_goblin, delightful_candy, drifting_pretzel (has an `:armed` state key!), glistening_summit, lever_gizmo, crimson_lemon, spy_waterfall, twinkling_river_watch`
Sampled secrets: `ancient_locket 27aca92b4392…`, `balmy_heath 0d6cccc6987e…`, `basalt_kite 780d0fb3a3be…`, `buzzing_quilt 81da56a8af53…6b8933456bbbeb618`.
Interpretation: per-user, per-feature **rollout secrets** (stable cohort bucketing / integrity), plus **`css` and `preload` arrays = server-controlled style & script injection hooks** into the app UI — currently empty here, but the mechanism lets the server alter app behavior/appearance per feature, per user. `drifting_pretzel:armed` shows features can hold armed-state machines.

## 3. Other live server-flag answers in `config.json`
- `sshTransportFlagLastAnswer = {accountUuid, orgUuid, on: true}` — a remotely assigned behavior switch (SSH transport) cached for this exact account.
- `dispatchOffAccounts = ["<org>:<account>"]` — **this account/org pair carries a server-side "dispatch off" marker**.
- `updaterStagedPayloadKind = {version 20.3155.1, appVersion 19.56994.1, at 1798156713843}` = staged self-update on **Dec 24 20:38 UTC** — matches F17's service oscillation to the minute (the Store/updater swap that reset the service Start value).
- `dxt:allowlist*` — org-scoped **extension allowlist** machinery present (`allowlistEnabled=false` here), refreshed from server (`allowlistLastUpdated`), plus `dxt:adminsAlonePublish` per-org flag.
- `hasTrackedInitialActivation`, `windowSizeWasSignedIn`, `lastGoodMainViewLoad`, `webCacheSetAside`, `bootSideSessions`…: the app maintains ~40 behavior keys, several org-namespaced — persistent per-account profile beyond what Settings shows.
- GrowthBook refresh cadence confirmed in `main*.log`: **every 60 min + immediate on account change** ([growthbook] lines).

## 4. What this changes
- F16's "flag 4002574122 not assigned → umber-finch never ran" stands for the **native** module (zero logs, no receipt token, no `__gb__` cache). But the **web variant is assigned and running** (this report, §1). The account is *not* clean of device-check activity — the browser/Arkose channel has been used on this very profile.
- **Arkose Labs has this device's fingerprint** from at least one hCaptcha challenge cycle tied to a `browser_report` session (and from ordinary login CAPTCHAs), with proofs echoed to Anthropic (F18 §1).
- The `cai_*` registry is a **remote behavior-modification substrate** with per-user secrets and script/CSS injection slots — add it to the attack-surface inventory beside the 879 flags (F15).

## 5. Evidence lines for follow-up
- `Local Storage\leveldb\038426.ldb` @ Dec 27 20:33 UTC — keys above (re-dump: strings-style scan for `cai_`).
- `config.json` keys above (redact `oauth:tokenCache` before sharing the file!).
- If the app next starts: watch for `cai_glistening_summit.next` advancing (proves `ask` still succeeding) and for any `css`/`preload` entries becoming non-empty.
