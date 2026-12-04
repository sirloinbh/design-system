# #140 Empty, no-results and no-filter-results states

## Why

The kit had `EmptyState` for a first empty list only. A search that finds nothing, filters that match nothing and a list the person just emptied each need their own message and next step (UI Pattern Atlas: No Results, No Filter Results, Emptied State).

## Changes

| File                                                    | Change                                                                                                                                                                                             |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/empty-states/empty-states.tsx`          | `NoResults` (clear the search), `NoFilterResults` (reset the filters), `EmptiedState` (undo). Each is an `EmptyState` with an icon, a title and one outline button; announced with `role="status"` |
| `src/components/empty-states/empty-states.test.tsx`     | Tests for the titles, the buttons, the 40-character cut of long search words, and the defaults                                                                                                     |
| `stories/Components/Feedback.stories.tsx`               | One story per variant                                                                                                                                                                              |
| `docs/ui-components.md`, `docs/ui-spec.md`, `delivery/` | The use guide, the spec entries and the regenerated delivery folder                                                                                                                                |

## Atlas map decisions kept

`all-caught-up` is skipped in `docs/atlas-map.md`, so no component is built for it; the guide says to use `EmptyState` with a plain title.

## Verification

`npm run check` passes. Baselines for the three new stories and the `ui-components` docs page were made in the pinned Playwright container.
