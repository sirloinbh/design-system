# #139 Delayed spinner and optimistic update helpers

## Why

Apps built their own spinner timing and optimistic updates, or went without (UI Pattern Atlas: Delayed Spinner, Optimistic UI).

## Changes

| File                                                                    | Change                                                                                                          |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `src/components/load-state/use-delayed.ts`                              | `useDelayed(active, { delayMs, minMs })`: shows after 300 ms, then stays at least 500 ms                        |
| `src/components/load-state/load-state.tsx`                              | `DelayedSpinner`: the spinner on that timing, with its space reserved                                           |
| `src/components/load-state/use-optimistic.ts`                           | `useOptimistic(serverValue)`: `run(next, save)` shows `next` at once, rolls back only when the newest run fails |
| tests, stories, `docs/ui-components.md`, `docs/ui-spec.md`, `delivery/` | Tests, two stories, the use guide, the spec entry, and the regenerated delivery folder                          |

## Atlas map decisions kept

`skeleton` and `spinner` stay as they are, and `top-loading-bar` is skipped (docs/atlas-map.md: a skeleton and a spinner are enough), so the card's top loading bar is not built.

## Verification

`npm run check` passes (15 tests in `load-state`, lint, types, Storybook build, delivery check). Showcase baselines for the two new stories come from the CI container.
