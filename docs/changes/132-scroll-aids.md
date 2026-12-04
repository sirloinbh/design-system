# #132 Add StickyActionBar, ScrollShadows and BackToTop

- Issue: [#132](https://github.com/sirloinbh/design-system/issues/132)
- Branch: `feat/132-action-bar`
- Related: epic #117, [Atlas map](../atlas-map.md)
- Release: minor

## Changes — 2026-12-05

- `src/components/scroll-aids/sticky-action-bar.tsx`: `StickyActionBar`: a named group stuck to the bottom of its scroll area with the bottom safe area; buttons stack on a phone.
- `src/components/scroll-aids/scroll-shadows.tsx` and `scroll-edges.ts`: `ScrollShadows`: a focusable, named scroll region with a soft shadow on each edge where content is hidden (vertical or horizontal; decorative shadows, no motion with reduced motion).
- `src/components/scroll-aids/back-to-top.tsx`: `BackToTop`: appears after a threshold, scrolls the page or a `target` (instantly with reduced motion) and moves focus to `#main`.
- `src/lib/icons.ts` and `icon-rules.mjs`: `BackToTopIcon` (`ArrowUpToLine`).
- Tests, stories `Components/ScrollAids`, `docs/ui-components.md` and `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.
- Not in this card: the apps' own bars.

## Verification

- `npm run check`; baselines for the new stories and the docs page from the pinned container.
