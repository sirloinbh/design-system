# #148 Data table with sorting, filtering, column visibility and pagination

Release: minor

The kit gets `DataTable` and `Pagination` on top of `Table`, for screens that look rows up or compare them.

## Change

| File                                                                              | Content                                                                                                                                                         |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/table/data-table-model.ts`                                        | Plain sort, filter and page logic (`nextSort`, `sortRows`, `filterRows`, `pageCount`, `pageRows`)                                                               |
| `src/components/table/data-table.tsx`                                             | `DataTable` (header sort buttons with `aria-sort`, filter box, Columns list, paging, optional phone cards with a Sort by list, live row count) and `Pagination` |
| tests, `stories/Components/DataTable.stories.tsx`, `docs/ui-spec.md`, `delivery/` | 22 tests, stories, spec sections, regenerated delivery copy                                                                                                     |

## Notes

- The rows are sorted, filtered and paged in the browser. For server-side paging use `Pagination` alone.
- Sort order and filter text are local state; a screen that wants them in the URL can use `list-query.ts` around it later.
