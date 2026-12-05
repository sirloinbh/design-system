# #151 Add swipe to delete, long press and pull to refresh for touch

- Issue: [#151](https://github.com/sirloinbh/design-system/issues/151)
- Branch: `feat/151-touch-actions`
- Related: epic #121, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `src/components/touch-actions/`: `SwipeToDelete` (a drag reveals a Delete button that is always in the page, so keyboard users reach it by Tab), `useLongPress` (500ms hold, cancelled by movement) and `PullToRefresh` (touch only, status in words, a "Refresh" button that shows on focus). No new package; new files only.
- Tests, the story `Components/TouchActions` (long press has no story: it is a hook), `docs/ui-components.md` section "Touch actions on lists", three map rows, two sections in `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.

## Verification

- Lint, typecheck and the new tests locally; the full check, axe scan and baselines in CI. Gestures were tested with pointer events in jsdom; a check on a real phone is still worth doing before an app adopts them.
