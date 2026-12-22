# #324 Warn before the session ends

- Issue: [#324](https://github.com/sirloinbh/design-system/issues/324)
- Branch: `feat/324-session-timeout`
- Parent: #320 UX building blocks for every app

Release: minor

## Changes — 2026-12-23

- New `components/session-timeout`: `useSessionTimeout({ expiresAt, warnBeforeMs, onExtend })` (status `active`, `warning` or `expired`, the time left, an `extend` that tracks pending and failure; one timeout before the warning, then one per second, none after the end) and `SessionTimeoutWarning`.
- The warning is a modal dialog with a live `m:ss` countdown, a polite screen-reader status that changes once a minute, "Stay signed in" (calls `onExtend`) and "Sign out" (when `onSignOut` is given). It closes when `expiresAt` moves later, and at the end it gives way to `SessionExpired`. Escape and outside clicks do not close it.
- The kit side takes `expiresAt` as input. The apps do not receive the expiry time today (`session-watch.ts` only reacts to a 401), so passing it needs a follow-up in the shared sign-in and each app; no app file is changed here.
- Docs: `docs/ui-components.md` "Session timeout warning", `docs/ui-spec.md` SessionTimeoutWarning; story "Warning".

## Verification

- Tests (fake timers): nothing before the warning time; the warning with the remaining time; the countdown and the once-a-minute spoken text; "Stay signed in" calls `onExtend` and the dialog closes when the expiry moves; a failed extend keeps the dialog and says so; "Sign out"; Escape does not close; at expiry `SessionExpired` appears; unknown and past expiry; `formatCountdown` rounding.
