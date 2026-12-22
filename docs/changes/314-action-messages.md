# #314 Show a message after button actions

- Issue: [#314](https://github.com/sirloinbh/design-system/issues/314)
- Branch: `feat/314-action-messages`
- Parent: #311 Standard error, loading and action feedback in every app

Release: minor

## Changes — 2026-12-22

- `toasts/toasts.ts`: `toastError(error, { title, fallback, onRetry, retryLabel, id })` (6 s; the reason from `errorText`, under the title when one is given; "Try again") and `toastInfo(message)`.
- `toasts/use-action.ts`: `useAction()` returns `{ busy, run }`. `run(task, { success, error, pending, retry })` runs one task at a time (built on `useBusy`), shows the success toast, a failure toast with the reason and a retry, and a loading toast only when the task takes over a second, replaced by the result. It resolves with the result, or `undefined` after a failure or a skipped press.
- Docs: `docs/ui-components.md` "Toasts" rows and "Messages after a button action" (usage, wording, where a failure goes instead of a toast); stories "Failed" and "Action with messages".
- Apps keep mounting `<Toaster />` once at the root; `AppShell` does not mount a second one.

## Verification

- Tests: `toastError` with and without a title, the fallback, the retry; `toastInfo`; `useAction` success with a result, failure with the server reason and a working retry, retry turned off, a second press ignored, the pending toast replaced by the result, and a quick action showing no pending toast.
