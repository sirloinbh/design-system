# #149 Row selection with bulk actions

Release: minor

`DataTable` can now select rows and act on them together.

## Change

| File                                                                                                   | Content                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/table/data-table.tsx`                                                                  | `selectable`, `selected`, `onSelectedChange`, `rowLabel`, `bulkActions`: a checkbox column (and a checkbox on each phone card), a header checkbox for the current page, and a bulk bar with the count, Select all N rows, Clear selection and the actions the screen passes |
| tests, `stories/Components/DataTable.stories.tsx`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | 7 new tests, a Selectable story, spec text, atlas rows `selectable-table` and `bulk-actions` now `have`                                                                                                                                                                     |

## Notes

- The selection is kept by `rowKey`, so it survives sorting, filtering and paging.
- `marquee-selection` stays `skip`: no app needs it.
