# #137 Add toast helpers for saves, undo and progress

- Issue: [#137](https://github.com/sirloinbh/design-system/issues/137)
- Branch: `feat/137-toasts`
- Related: epic #119, [Atlas map](../atlas-map.md)
- Release: minor

## Changes — 2026-12-05

- `src/components/toasts/toasts.ts`: `toastSaved(message)`, `toastWithUndo({ message, onUndo, onExpire, duration, label })` (an "Undo" button for 6 seconds; `onExpire` runs when it goes away without an undo) and `toastProgress(message)` (one toast with a percentage; `update`, `done`, `fail`). They wrap the existing `ui/sonner` toaster, so no new dependency.
- Tests, the story `Components/Toasts` (buttons only, so its baselines are static), `docs/ui-components.md` section "Toasts"; `delivery/ui/frontend/` regenerated.
- Not in this card: the apps' own toast code migrates in their cards.

## Verification

- `npm run check`; baselines for the new story from the pinned container.
