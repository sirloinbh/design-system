# #156 Pickable calendar heatmap

Release: minor

The kit already had a calendar heatmap (`Heatmap`, from #18). The Atlas pattern `calendar-heatmap` also asks for picking a day, keyboard movement and a value that does not hide in a tooltip, so those are added instead of a second component.

## Change

| File                                                                                                       | Content                                                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/month-calendar/heatmap.tsx`                                                                | New props `selected` and `onSelect`: days become buttons in one grid (single tab stop, arrows by day and week, Home and End), and a readout line under the grid names the day under the pointer or focus |
| tests, `stories/Components/MonthCalendar.stories.tsx`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | 2 tests, a pickable story, spec text, atlas row `calendar-heatmap` now `have`                                                                                                                            |

## Notes

- Nothing changes without `onSelect`: the grid stays read-only with `role="img"` cells.
- Pickable days stay 14px (dense on purpose); the spec says to use the MonthCalendar when touch targets matter.
