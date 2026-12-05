# #152 Sortable list and kanban board

- Issue: [#152](https://github.com/sirloinbh/design-system/issues/152)
- Branch: `feat/152-sortable-kanban`
- Related: epic #121, the [atlas map](../atlas-map.md)
- Release: minor

Items can be reordered and moved between columns by drag and by keyboard, with no drag library.

## Changes

| File                                                                                                                    | Content                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/sortable/move.ts`                                                                                       | Pure helpers: `moveItem`, `moveBetween`, `findItem`, `sameOrder`, `indexFromPoint`, `columnFromPoint`                                                                                                                                                                                                                                                                           |
| `src/components/sortable/sortable.tsx`                                                                                  | `SortableList` and `KanbanBoard` on one shared hook. The grip button is the only drag start and the keyboard control (Space or Enter picks up, arrows move, Space or Enter drops, Escape cancels), with polite announcements and focus kept on the grip. Pointer drags use window listeners, because a card that changes column is a new element and would lose pointer capture |
| `src/components/sortable/move.test.ts`, `sortable.test.tsx`                                                             | 21 tests: the helpers, keyboard flows, announcements, Escape, pointer reorder and cross-column drags (with mocked rectangles), empty column                                                                                                                                                                                                                                     |
| `stories/Components/Sortable.stories.tsx`, `docs/ui-components.md`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | Stories, guidance, spec, 3 atlas rows now `have`                                                                                                                                                                                                                                                                                                                                |

## Notes

- Both components are controlled: they report the arrangement through `onChange` and keep no copy. Saving the order is the app's job.
- Dragging works through Pointer Events, so mouse, touch and pen behave the same; the grip is `touch-none` so a drag does not scroll the page. A real-device check of the touch drag is a user step.
