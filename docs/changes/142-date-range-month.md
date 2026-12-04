# #142 Date range, quick date chips and month picker

Release: minor

Part of the Atlas map cards #121-#143 (UI Pattern Atlas patterns `date-picker`, `date-range-picker`, `quick-date-chips`, `month-picker`).

## Change

| File                                                                                                       | Content                                                                                                                             |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/ui/date-range.ts`                                                                          | Plain helpers: `quickRange`, `monthBounds`, `rangeFits`, `rangeProblem`, `parseMonth`, `formatMonth`                                |
| `src/components/ui/quick-date-chips.tsx`                                                                   | `QuickDateChips`: Today, Yesterday, Last 7 days, This month, Last month                                                             |
| `src/components/ui/date-range-field.tsx`                                                                   | `DateRangeField`: two `DateField`s, each calendar stops at the other end, an end before the start is named in words, optional chips |
| `src/components/ui/month-field.tsx`                                                                        | `MonthField`: `YYYY-MM` text field with a year and month popover                                                                    |
| tests, `stories/Components/DateRange.stories.tsx`, `docs/ui-spec.md`, `docs/ui-components.md`, `delivery/` | 18 tests, four stories, spec sections, file list, delivery copy                                                                     |
| `docs/atlas-map.md`                                                                                        | `date-picker` was already in the kit (`DateField`); it and the three new patterns are now `have` (66 have, 117 build)               |

## Notes

- `DateField` and `TimeField` already existed, so the card needed only the range, the chips and the month picker.
- The range is typed or picked per end; there is no single two-month range calendar.
