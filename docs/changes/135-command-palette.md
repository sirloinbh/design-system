# #135 Add CommandPalette and ShortcutsModal

- Issue: [#135](https://github.com/sirloinbh/design-system/issues/135)
- Branch: `feat/135-command-palette`
- Related: epic #118, [Atlas map](../atlas-map.md)
- Release: minor

## Changes — 2026-12-05

- `src/components/command-palette/command-palette.tsx`: `CommandPalette` (`open`, `onOpenChange`, `commands`): a dialog with a combobox and a list box of the app's commands (label, keywords, group, shortcut, `onSelect`). Arrows move, Enter closes the palette and runs the command, Esc closes; the count is announced; it starts empty each time. It reuses the search dialog's matching and markup pattern.
- `src/components/command-palette/shortcuts-modal.tsx`: `ShortcutsModal`: groups of keys and actions as description lists.
- `src/components/command-palette/use-palette-shortcuts.ts`: `usePaletteShortcut` (Ctrl or Cmd + Shift + P; Ctrl+K too with `plainK`, because Ctrl+K belongs to `SearchDialog`) and `useShortcutsKey` ("?" outside a field).
- Tests, stories `Components/CommandPalette`, `docs/ui-components.md` and `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.
- Not in this card: wiring the palette into `AppShell`; apps register their own commands.

## Verification

- `npm run check`; baselines for the new stories and the docs page from the pinned container.
