# Finding 11 — "Watch / Record" mode: screen frames + microphone PCM (consent-gated)

**Severity: MEDIUM (capability), LOW on this machine.** Backed by native exports `watchRecorderStart/Stop/Subscribe/NowT`, `watchVoiceoverStart/Stop`, `watchVoiceoverSubscribePcm`, `watchVoiceoverSubscribeMicState`, `watchVoiceoverListInputDevices`, `watchTreeNames`, `watchPlayingSound`, `watchHighCommit` (`watch_recorder.rs`, `watch_voiceover.rs` in the native addon).

## What the events show
`cu_watch_record_chooser_shown`, `cu_watch_record_started/stopped_away`, `cu_watch_record_permission_blocked`, `cu_watch_record_pill_hold_timeout`, `cu_watch_record_narration_failed`, `cowork_watch_record`, plus `watch_frames / watch_frames_matched / unmatched / dropped`, `watch_mints`, `watch_nudges`, `voice_call*`, `voice_model`.

Interpretation: a "watch me work" demo-recording mode:
- **Screen/frames** are captured and frame-matched (`frames_matched`)
- **`watchVoiceoverSubscribePcm` streams RAW microphone PCM** to the app (voice narration), with device list & mute-state subscriptions and speaker-mute detection (`speaker_muted.rs`)
- UI "pill hold" + chooser + permission events ⇒ a real consent UX with hold-to-record and a system permission gate (`cu_watch_record_permission_blocked`)
- `watchTreeNames/watchNamesBelow` — while watching, it can enumerate app/process names under a window tree for context

## Risk notes
- Mic PCM reach is genuine and native; whether audio leaves the machine is decided by the upload path during a watch session (voice turns are sent to the model by design — the feature is voice narration).
- Sensitive-screen masking exists as an analytics dimension (`sensitive_mask` in the event-field list), implying screen content is processed and masking is applied *somewhere* in the pipeline — worth probing on a real capture.
- The consent events exist in code; on a machine with `cu_watch_record_*` appearing in logs, treat a session as audio+screen recorded. **This machine: zero occurrences** (never used).
