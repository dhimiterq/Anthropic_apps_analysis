# Finding 20 — 🔴 Ad-tech destinations, third-party fingerprints actually present, PII at rest, full codename registry, permanent Sentry device ID

**Sources:** `Roaming-Claude\Local Storage\leveldb\038426.ldb` (plaintext, unencrypted), `Network\Cookies`, `sentry\queue\`, `clear-organizations.json`, `config.json`.

## 1. Marketing/ad-tech inside the web bundle (consent-gated, destinations enumerated)
localStorage key `consented-queue:v1:<hashed-token>:dest-DoubleClick Floodlight:lock` + `…:dest-Facebook Pixel:lock` → the app ships an **ad-conversion buffering queue**: events are held locally for **DoubleClick Floodlight** and **Facebook Pixel** destinations until consent unlocks them. Both were **locked** on this profile (never unlocked → pixels never fired here; no Google/FB cookies — §2 corroborates).
Cached org feature object shows the marketing integrations toggled per-org: `googleAnalytics`, `hubspotInstall`, **`marketoEnrichment`** (B2B contact enrichment), `conversionsDisabled`, GA4 IDs. → The "free product" web client carries a full enterprise marketing stack (GA4 + HubSpot + Marketo + Floodlight + Meta Pixel); consent is the only thing separating users from ad-network transmission.

## 2. Third-party device fingerprints actually PRESENT in the app webview (`Network\Cookies`)
| Domain | Cookie | What it is |
|---|---|---|
| `m.stripe.com` | 1 | **Stripe Radar machine fingerprint** (billing-device ID) — present even on a free account: the billing widget and its fingerprinter load in the webview |
| `.linkedin.com` / `.www.linkedin.com` | 2 | **LinkedIn Insight Tag** — B2B ad tracker ran inside Claude's webview |
| `.claude.ai` ×26 / `.claude.com` ×1 | — | first-party |
No doubleclick/meta cookies → those two stayed locked. LinkedIn/Stripe did **not** require the consent queue.

## 3. PII at rest, unencrypted, in LevelDB (plaintext!)
Cached session/traits blob contains: **email (`<OWNER-EMAIL>` — this machine's owner), `country:"CA"`, `created_at` 2024-11-18, account/org UUIDs, `billing_type`, subscription plan (`free`), `is_personal`, `deployment_mode`, commercial flags, full UA** (with Claude/1.3561.0 + Electron/41.2.0/Chrome/146). LevelDB is stored in cleartext — any malware/user with the folder reads it all (contrast: `oauth:tokenCache` at least is DPAPI-ish; traits are raw). Also `discoverable-organizations-last-read` viewer-scoped; `webCacheSetAside` shows the app manages a staged offline/online web-cache switch.

## 4. Full `cai_*` registry (as-served, supersedes F19 partial list)
Wrapper: `{"build":"1d6d450af0","account":<uuid>,"organization":<uuid>,"imports":{…}}` — per-import `{secret(48-hex), hash, css:[], preload:[]}`. Recovered codename roster (≈40): `basalt_kite, ancient_locket, balmy_heath, buzzing_quilt, cosmic_patio, crimson_lemon, spy_waterfall, dapper_goblin, delightful_candy, drifting_pretzel, fluffy_daffodil, frosty_whirlpool, gentle_pinwheel, gossamer_leaf, humble_oasis, marshmallow, jazzy_prairie, knitted_sky, magical_origami, savanna, teal_pebble, velvet_…, soft_star…, squishy_acor…, zany_alcove, twinkling_river, glistening_summit, claude_ai_hub_web …` — same naming scheme as umber-finch. `css:[]/preload:[]` = the (currently empty) **remote script/style injection slots** (F19 §2).

## 5. Model-governance metadata persisted per message
Cached refusal record: `{"messageUuid":…,"stopDetails":{"type":"refusal","category":"reasoning_extraction","explanation":"Sonnet 5.5's safeguards flagged this message…","retry_suggestion":{"model":"claude-sonnet-4-6","thinking":{"effort":"medium"}}}}` — the client stores **which of your messages tripped safety classifiers and the exact downgrade route** (flagship Sonnet 5.5 → older 4-6, thinking-effort forced to medium). Server-side refusal classification of your content, mirrored to local disk in plaintext.

## 6. Permanent identifiers and offline Sentry backlog
- `sentry\queue\` — **40 unsent session envelopes** (Nov 10 → Dec 19): every app launch reported a Sentry *session* with **`did = <SENTRY-DID>` — one constant device ID across 18 different app releases** (Claude@4.23118 → 19.39161; i.e., this install tracked continuously back through major versions). `did` is Sentry's distinct device ID: a **permanent installation identifier independent of the account**, shipped with `release`, `environment`, `user_agent:Node.js/24`. `dump-organizations.json` confirms the org UUID is attached to crash telemetry.
- `clear-organizations.json` → this account belongs to **two orgs**: `<ORG>-…` (active) and **`<SECOND-ORG-UUID>`** (second affiliation, previously undocumented in these reports).
- `config.json` extras: `webCacheSetAside` cycle, `bootSideSessions`, `dispatchOffAccounts` (F19).

## 7. Net additions to the ledger
| Item | Type | Fires on this machine? |
|---|---|---|
| DoubleClick Floodlight / Meta Pixel | ad conversion pixels, consent-buffered | No (locked) |
| GA4 + HubSpot + **Marketo enrichment** | marketing/B2B stack, org-gated | org-flag dependent (flags cached as served) |
| Stripe Radar fingerprint | third-party device ID | **Yes** (cookie present) |
| LinkedIn Insight Tag | B2B tracker | **Yes** (cookies present) |
| Sentry sessions w/ permanent `did` | launch beacon | **Yes** (40 queued offline, rest delivered live) |
| Refusal/classifier mirrors | content-governance metadata | Yes (plaintext on disk) |
| `cai_*` secrets + injection slots | remote feature substrate | Cache present, payloads empty |
