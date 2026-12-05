# #136 Unify popover, tooltip, hover card, dropdown and context menus

- Issue: [#136](https://github.com/sirloinbh/design-system/issues/136)
- Branch: `feat/136-overlays`
- Related: epic #118, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `src/components/ui/overlay-styles.ts`: the one place for the panel, tooltip, menu, menu item, label and separator classes, the layer token and the open and close motion.
- New `ui/popover.tsx`, `ui/tooltip.tsx` (`Tooltip` and `TooltipProvider`), `ui/hover-card.tsx` and `ui/context-menu.tsx` on the Radix primitives already in the `radix-ui` package (no new dependency), with tests.
- `ui/dropdown-menu.tsx`, `ui/date-field.tsx` and `ui/month-field.tsx` now read their item, label, separator and panel classes from `overlay-styles.ts`. The strings are the same as before, so nothing looks different.
- Stories `Components/SmallOverlays`, the "Small overlays" section in `docs/ui-components.md`, entries in `docs/ui-spec.md`, and four Atlas map rows moved from build to have (`dropdown-menu` was already have).
- `delivery/ui/frontend/` regenerated.

## Verification

- `npm run check`; baselines for the new stories and the docs page from the pinned container.
