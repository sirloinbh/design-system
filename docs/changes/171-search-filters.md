# #171 Add search filters with filter chips and sort

- Issue: [#171](https://github.com/sirloinbh/design-system/issues/171)
- Branch: `feat/171-search-filters`
- Related: epic #126, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `src/components/search-filter/`: `FilterChip` (an applied filter with a remove button), `SearchFilters` (toggle chip groups, a named "Active filters" list, "Clear all") and `SearchSort` (a labelled native select). New files only.
- `no-filter-results` was built in #140 (`NoFilterResults`); the map row now points to it and the docs say when to use it with the filters.
- Not built: `search-scope-tabs` is in the map under this card but not in its task list; `NavTabs` covers tabs. Reopen it when an app needs scope tabs on a search page.
- Tests, the story `Components/SearchFilter`, `docs/ui-components.md` section "Search filters, filter chips and sort", the map rows, three sections in `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.

## Verification

- Lint, typecheck and the new tests locally; the full check, axe scan and baselines in CI.
