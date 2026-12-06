# #263 Make ai-shell.test.tsx strictest-clean

Release: patch (1.6.1)

`src/components/layout/ai-shell.test.tsx` read `first[0]` and `first[1]` from a possibly undefined element (TS2532 under `noUncheckedIndexedAccess`), so the kit did not pass `typecheck:strictest` in an app with the strictest tsconfig preset. The test now throws a clear error when the capture request is missing before it reads the request, so a missing request still fails the test. No behaviour change in the kit.

Follow-up to [#249](249-strictest-clean.md).
