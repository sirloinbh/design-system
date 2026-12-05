# #170 Add search suggestions, recent searches and highlighted matches

- Issue: [#170](https://github.com/sirloinbh/design-system/issues/170)
- Branch: `feat/170-search-suggestions`
- Related: epic #126, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `src/components/search-assist/`: `SearchSuggestions` (named list, matched words in bold, arrow-key movement), `RecentSearches` (run again, remove, clear all), `useRecentSearches` (localStorage, newest first, no duplicates, capped) and `SearchTermHighlight` with the `splitByTerms` helper (`search-term-match.ts`). New files only; `search/search-dialog` is not changed.
- Tests, the story `Components/SearchAssist`, `docs/ui-components.md` section "Search suggestions, recent searches and highlights", the map rows, three sections in `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.

## Verification

- Lint, typecheck and the new tests locally; the full check, axe scan and baselines in CI.
