# #144 Add MultiSelect and TagInput

- Issue: [#144](https://github.com/sirloinbh/design-system/issues/144)
- Branch: `feat/144-multi-select`
- Related: epic #120, [Atlas map](../atlas-map.md)
- Release: minor

## Changes — 2026-12-05

- `src/components/multi-select/multi-select.tsx`: `MultiSelect` (`value`, `onValueChange`, `options`, `listLabel`, ...): several values from a fixed list as removable chips, with a filtered list-box that stays open while you pick (WAI-ARIA list-box with `aria-multiselectable`, `aria-activedescendant`; arrows, Enter, Escape, Backspace).
- `src/components/multi-select/tag-input.tsx`: `TagInput`: free-form tags added with Enter or a comma (pasted lists too), duplicates and blanks skipped, limit `maxTags`, Backspace removes the last. Enter never submits the form.
- `src/components/multi-select/tag-chip.tsx`: the shared removable chip ("Remove <value>" buttons).
- `combobox` and `segmented-control` already existed; this card links them in the docs section "Choosing and tagging".
- Tests, stories `Components/MultiSelect`, `docs/ui-components.md` and `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.

## Verification

- `npm run check`; baselines for the new stories and the docs page from the pinned container.
