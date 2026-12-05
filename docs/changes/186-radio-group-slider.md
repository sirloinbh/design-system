# #186 Radio group, radio card, slider and range slider

Release: minor

UI Pattern Atlas patterns `radio-group`, `radio-card`, `slider` and `range-slider`.

## Change

| File                                                                                                         | Content                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/components/ui/radio-group.tsx`                                                                          | `RadioGroup`, `RadioGroupItem`, `RadioOption` (label and description as one press area) and `RadioCard`, on Radix `RadioGroup` (already in `radix-ui`) |
| `src/components/ui/slider.tsx`                                                                               | `Slider`: one value is a slider, two values are a range slider; the value is shown as text; thumbs are named for screen readers                        |
| tests, `stories/Components/RadioSlider.stories.tsx`, `docs/ui-spec.md`, `docs/ui-components.md`, `delivery/` | 11 tests, four stories, spec sections, file list, delivery copy                                                                                        |
| `docs/atlas-map.md`                                                                                          | The four patterns are now `have` (73 have, 110 build)                                                                                                  |

## Notes

- No new package: Radix `RadioGroup` and `Slider` come with `radix-ui@1.7.0`.
- A slider is for approximate values. The spec says to use `NumberInput` or `MaskedInput` when the exact number matters.
