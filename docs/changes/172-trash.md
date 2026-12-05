# #172 Trash with restore instead of immediate delete

Release: minor

Deleted records go to a trash for 30 days and can be restored: the screen part in the kit and a backend recipe for the apps.

## Change

| File                                                                                               | Content                                                                                                                                      |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/trash/trash.tsx`                                                                   | `TrashList` (rows with days left, Restore, Delete forever, optional Empty trash, empty state); `trash-days.ts` has `daysLeft` and `keptText` |
| `docs/trash-recipe.md`                                                                             | Soft delete column, restore and trash endpoints, nightly purge, and the delete, undo, trash flow                                             |
| tests, `stories/Components/Trash.stories.tsx`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | 6 tests, three stories, atlas rows `trash` and `undo` now `have` (`undo` is `toastWithUndo`, which already shipped)                          |

## Notes

- Delete forever and Empty trash ask first. The undo toast right after a delete is the existing `toastWithUndo`.
- The recipe keeps the 30 days in two places (backend purge and `retentionDays`); the recipe says to keep them in step.
