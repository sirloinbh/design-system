# #312 Add error pages for each failure situation and catch render crashes

- Issue: [#312](https://github.com/sirloinbh/design-system/issues/312)
- Branch: `feat/312-error-pages`
- Parent: #311 Standard error, loading and action feedback in every app

Release: minor

## Changes — 2026-12-22

- `error-screens.tsx`: new `SessionExpired` (401, "Sign in again", default reload so the app's sign-in gate takes over) and `ServerError` (5xx, timeout, unreachable server; retry). `errorSituation(error)` maps a `RequestError` or any thrown value to a situation, and `RequestErrorScreen` renders the matching screen; while offline it retries by itself when the connection returns.
- `AppErrorBoundary` catches a render error and shows `ErrorState` with "Reload page"; a new `resetKey` clears it. `AppShell` wraps its page content in it keyed by the path, so every app on `AppShell` gets it without code changes, and the menu stays usable after a crash.
- `lib/use-online.ts`: `useOnline()` and `isOnline()` from the browser's `online` and `offline` events.
- Icons: `SignInIcon` (`LogIn`) and `ServerErrorIcon` (`ServerCrash`) added to `lib/icons.ts`, `ICON_MEANINGS` and the spec table.
- Docs: `docs/ui-components.md` "Failure screens" (two rows, picking the screen from the error, render crashes) and `docs/ui-spec.md` sections; three new stories.

## Verification

- Tests: the two new screens, every status and kind mapping (offline wins), the request error screen per situation, the offline auto retry, the boundary catching, reporting and resetting, and `AppShell` showing the error inside the frame and clearing it on another page.
