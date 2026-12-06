# Search scope tabs (#237)

- Issue: [#237](https://github.com/sirloinbh/design-system/issues/237)
- Related: epic #126, [Atlas map](../atlas-map.md)
- Release: minor

## Changes

- `src/components/search-filter/search-scope-tabs.tsx`: `SearchScopeTabs`, a tab list for the scopes of one result list ("All 12", "Pages 4", "Content 8"). Each tab shows its count (and says it to a screen reader), arrows, Home and End move and choose, the chosen tab is the only one in the tab order, and a polite status says what the scope found. `panelId` links the tabs to the result list.
- Tests, the story `Components/Search and discovery/SearchFilter` (ScopeTabs), the `docs/ui-components.md` row, and the map row for `search-scope-tabs`.
- The map rows for `data-table` and `pagination` were still `build`; `DataTable` and `Pagination` shipped in 1.3.0 (#148, closed), so they are `have` now and the Totals line is recounted (141, 46, 258).

## Verification

`npm run check`; the new story baselines come from CI's pinned container.
