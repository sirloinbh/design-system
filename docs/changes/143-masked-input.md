# #143 Masked input for money and units

Release: minor

UI Pattern Atlas patterns `number-stepper`, `input-mask` and `time-picker`.

## Change

| File                                                                                                         | Content                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/ui/input-mask.ts`                                                                            | Plain helpers: `toRaw`, `toDisplay`, `rawNumber`, caret helpers                                                                                                                                    |
| `src/components/ui/masked-input.tsx`                                                                         | `MaskedInput`: thousands separators and a unit or prefix while typing; the kept value is plain text; pasted `₩1,200` keeps only the number; the caret stays on its digit; numeric keypad on phones |
| tests, `stories/Components/MaskedInput.stories.tsx`, `docs/ui-spec.md`, `docs/ui-components.md`, `delivery/` | 15 tests, three stories, spec section, file list, delivery copy                                                                                                                                    |
| `docs/atlas-map.md`                                                                                          | `number-stepper` (`NumberInput` has − and + buttons) and `time-picker` (`TimeField`) were already in the kit; with `input-mask` they are now `have` (69 have, 114 build)                           |

## Notes

- Only the input mask was missing. The atlas map had `number-input has no stepper buttons`, which was wrong.
- The value is the raw text, like the kit's other fields; the form and the server still validate it.
