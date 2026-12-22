# #321 Show an offline banner in every app

- Issue: [#321](https://github.com/sirloinbh/design-system/issues/321)
- Branch: `feat/321-offline-banner`
- Parent: #320 UX building blocks for every app

Release: minor

## Changes - 2026-12-23

- `offline-banner.tsx`: new `OfflineBanner` built on `useOnline()`. A polite status line with `OfflineIcon` and "You are offline"; "Back online" for four seconds after the connection returns (`backOnlineMs`), then hidden and without height. Going offline again during "Back online" shows the offline text at once.
- `AppShell` renders it under the top bar, so every app gets it without code changes.
- Docs: `docs/ui-components.md` "Offline banner", `docs/ui-spec.md` `OfflineBanner`, `docs/layout.md`; a story with the two visible states.

## Verification

- Tests: hidden while online; shown and announced when going offline; starting offline; "Back online" then hidden after the delay; offline again during "Back online"; `AppShell` renders it under the top bar.
