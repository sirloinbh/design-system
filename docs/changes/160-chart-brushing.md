# #160 Chart brushing to narrow a linked list

Release: minor

A bar chart can be narrowed to a period, and the list and totals below it follow.

## Change

| File                                                                                                    | Content                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/chart/brush-chart.tsx`                                                                  | `BrushChart`: bars as buttons, drag, click, Shift+click or Shift+arrows to pick a period, Escape or Clear to end it, and a status line that writes the period out |
| `src/components/chart/chart-data.ts`                                                                    | `BrushRange` and `brushTotals` (count and sum of the picked bars)                                                                                                 |
| tests, `stories/Components/BrushChart.stories.tsx`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | 5 tests, a linked-list story, atlas row `chart-brushing` now `have`                                                                                               |

## Notes

- The app owns the range and filters its own list; the story shows the pattern.
- Keyboard and screen reader users get the same control as the pointer: every bar is a button and the period is written out.
