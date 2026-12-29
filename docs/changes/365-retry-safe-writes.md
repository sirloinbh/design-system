# A retried write keeps its own key (#365)

Release: minor

- Issue: [sirloinbh/design-system#365](https://github.com/sirloinbh/design-system/issues/365)
- `createRetryKeys` keeps one key per request instead of only the last one. The answer to request A no longer clears the key of request B. `answered(request)` forgets one request. `answered()` still works and forgets all, as before.
- `useAction` gives the task an idempotency key that stays the same when "Try again" runs it again. Existing tasks that take no argument work as before.
- Chose to pass a key over telling apps to set `retry: false`: the person keeps "Try again", and the server can tell a retry from a new entry. An app whose server does not read `Idempotency-Key` still sets `retry: false`; the docs say so.
- App step, optional: send the key in actions that create something, and pass the request to `answered` where two requests can overlap.

## Verification

- Tests for overlapping requests, and for the key across "Try again" and across a new press.
