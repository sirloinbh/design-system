# AppShell reports a page crash (#382)

Release: minor

- Issue: [sirloinbh/design-system#382](https://github.com/sirloinbh/design-system/issues/382)
- `AppShell` takes `onError` and hands it to its `AppErrorBoundary`. Before, an app on `AppShell` could not learn that a page had crashed.
- App step, optional: pass `onError` and send the error to the app's log.

## Verification

- The render crash test checks that the handler gets the error and the component stack.
