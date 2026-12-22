# #313 Show a loading spinner for every request and async wait

- Issue: [#313](https://github.com/sirloinbh/design-system/issues/313)
- Branch: `feat/313-activity-spinner`
- Parent: #311 Standard error, loading and action feedback in every app

Release: minor

## Changes — 2026-12-22

- `lib/activity.ts`: an app-wide count of work in flight: `beginActivity()` (returns its end function, safe to call twice), `trackActivity(promise | fn)`, `activityCount()`, `subscribeActivity()` and `useActivity()`.
- `lib/api.ts`: `requestJson` and `requestForm` count each request until it settles (success, failure, abort, timeout). `background: true` leaves a request out (polling, prefetching).
- `load-state.tsx`: `ActivityIndicator`, a 16px `DelayedSpinner` (after 300 ms, at least 500 ms) fed by the count. `AppShell` shows it in the top bar after the app icon, so every app gets it without code changes.
- Docs: `docs/ui-components.md` "A spinner for every request" (what to do for requests, background requests, other async work, direct `fetch`), `docs/ui-spec.md` `ActivityIndicator`; a story.

## Verification

- Tests: the count for success, failure, abort, timeout and a thrown function; background requests not counted; `useActivity`; the indicator's delay and minimum time and a quick wait showing nothing; `AppShell` showing the spinner in the top bar.
