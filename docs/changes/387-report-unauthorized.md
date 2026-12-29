# Direct fetch calls can report a 401 (#387)

Release: minor

- Issue: [sirloinbh/design-system#387](https://github.com/sirloinbh/design-system/issues/387)
- `lib/api` exports `reportUnauthorized()`. Code that calls `fetch` itself calls it on a 401, and the sign-in gate then sends the person to sign-in, as it does for `requestJson`.
- The AI chat, its confirmations and Quick capture report their 401 this way. The gate's guard against a redirect loop applies to them too.
- Next, outside this repository: `web-push.ts` in project-standards, and the direct calls in home (home#57).

## Verification

- A test covers a 401 and a 403 from the chat and from Quick capture.
