# #153 Add a virtualized list for long histories

- Issue: [#153](https://github.com/sirloinbh/design-system/issues/153)
- Branch: `feat/153-long-list`
- Related: epic #121, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `src/components/long-list/`: `VirtualizedList` (fixed row height, only the rows in view are drawn, focusable named scroll region with `aria-posinset` and `aria-setsize`), `InfiniteScroll` (IntersectionObserver marker plus the Load more button as the keyboard and fallback path) and `LoadMore` (load, loading, failed and finished states in words). No new package; new files only.
- Tests, the story `Components/LongList`, `docs/ui-components.md` section "Long lists", three map rows, three sections in `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.

## Verification

- Lint, typecheck and the new tests locally; the full check, axe scan and baselines in CI.
