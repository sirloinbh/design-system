# #141 Error, offline, not-found and permission-denied screens

## Why

A failure that replaces the content had no shared screen: apps built their own or showed bare text (UI Pattern Atlas: Error State, Offline State, 404 Page, Permission Denied).

## Changes

| File                                                            | Change                                                                                                                                                                                                          |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/error-screens/error-screens.tsx`                | `ErrorState` (retry, announced at once), `OfflineState`, `NotFoundPage` (link or button home) and `PermissionDenied` (back or a custom action). Each is an `EmptyState` with an icon, a title and one next step |
| `src/components/error-screens/error-screens.test.tsx`           | Tests for roles, titles, the retry and the pending state, and the next steps                                                                                                                                    |
| `src/lib/icons.ts`, `src/lib/icon-rules.mjs`, `docs/ui-spec.md` | Four icons by meaning: `ErrorIcon`, `OfflineIcon`, `NotFoundIcon`, `LockedIcon`                                                                                                                                 |
| `stories/Components/ErrorScreens.stories.tsx`                   | One story per screen                                                                                                                                                                                            |
| `docs/ui-components.md`, `docs/ui-spec.md`, `delivery/`         | The use guide, the spec entries and the regenerated delivery folder                                                                                                                                             |

## Atlas map decisions kept

`alert-banner` is already in the kit (`AlertBanner`), so no new banner is built; the guide says when it is the right notice. `maintenance-page` and `locked-content` are skipped in `docs/atlas-map.md`.

## Verification

`npm run check` passes. Baselines for the four stories and the `ui-components` docs page were made in the pinned Playwright container.
