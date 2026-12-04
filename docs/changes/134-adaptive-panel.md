# #134 Add an adaptive bottom sheet and drawer panel

- Issue: [#134](https://github.com/sirloinbh/design-system/issues/134)
- Branch: `feat/134-bottom-sheet`
- Related: epic #118, [Atlas map](../atlas-map.md)
- Release: minor

## Changes — 2026-12-04

- `src/components/adaptive-panel/adaptive-panel.tsx`: `AdaptivePanel` (`title`, `description`, `children`, `footer`, `trigger`, `open`, `onOpenChange`). Under 768px it is the draggable bottom sheet (`ui/drawer`, vaul: drag the handle down to close, which covers swipe-to-dismiss); from 768px it is a drawer from the right edge (`ui/sheet`). Both close with Escape or the close button and keep focus inside. The switch follows `matchMedia`.
- The atlas map said `ui/sheet` only slides from a side. `ui/drawer` was already a draggable bottom sheet, so this card adds only the responsive switch and no new drag code. Corrected in `docs/atlas-map.md`.
- Tests and the story `Components/AdaptivePanel` (with baselines from CI); `docs/ui-components.md` and `docs/ui-spec.md` sections; `delivery/ui/frontend/` regenerated.
- Not in this card: snap points; apps swap their own panels in their own cards.

## Verification

- `npm run check`; showcase baselines from the CI artifact (the local container run is memory-heavy).
