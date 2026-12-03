# #178 AppShell top bar fits 320px

## Why

At 320px on a touch screen the top bar's action row ended at 328px, so every app page scrolled sideways. Found by the mobile e2e project (project-standards#1349) in workout-memo.

## Changes

| File                                  | Change                                                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `src/components/layout/app-shell.tsx` | Gap between the top bar items is 4px below 360px (8px from 360px); the logo link may shrink to its icon below 360px |
| `showcase/tests/stories.pw.ts`        | A 320px touch-screen overflow check on the AppShell story                                                           |
| `delivery/`                           | Regenerated                                                                                                         |

## Tests

`npm run check`. The showcase browser check runs in CI.
