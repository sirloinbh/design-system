# The toast tests leave no timer behind (#465)

Release: patch

- Issue: [#465](https://github.com/sirloinbh/design-system/issues/465)
- Sonner removes a closed toast with a timer of 200 ms. A test that closed a toast near the end of its file could leave that timer running. It then fired when the page was gone and threw `ReferenceError: window is not defined`, which can fail a run whose tests all passed.
- `toasts.test.tsx`, `use-action.test.tsx` and `sonner.test.tsx` now use fake timers in every test. Timers that still wait at the end of a test are dropped. These are all the test files that show toasts.
- Chose fake timers over a wait after each test: a second close starts a second timer, so a wait for the toast to disappear can end too early.
- Only test files change. The apps get them with the release after 1.13.0.

## Verification

- Before the fix, 6 full runs of `toasts.test.tsx` with the normal config passed: the test process usually ends before the timer fires. With a temporary test environment that keeps the process alive for half a second after the page is gone, the error came in 3 of 3 runs. Vitest itself did not turn red there, so the errors were counted with a listener in that environment.
- After the fix `toasts.test.tsx` ran 50 times in a row with the normal config and 50 times with the slow one: all passed, and no late error.
- `use-action.test.tsx` had the same error when its "Try again" test ran alone, and has none now. `sonner.test.tsx` showed none before either; it got the same guard because its cleanup closes toasts too.
