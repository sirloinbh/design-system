# #158 Donut and waffle charts for shares

Release: minor

Shares of a whole get two small components, so apps stop drawing their own.

## Change

| File                                                                                                     | Content                                                                                                                                                     |
| -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/chart/share-chart.tsx`                                                                   | `DonutChart` and `WaffleChart`: a hidden drawing and a visible list with every slice's name, value and percent; more than `limit` slices merge into "Other" |
| `src/components/chart/chart-data.ts`                                                                     | `sliceShares` and `largestRemainder` (percents and squares that add up exactly)                                                                             |
| `src/components/chart/chart-looks.ts`                                                                    | the colours and marker shapes moved out of chart.tsx, so the share charts use the same ones                                                                 |
| tests, `stories/Components/ShareCharts.stories.tsx`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | 5 tests, three stories, atlas rows `donut-chart` and `waffle-chart` now `have`                                                                              |

## Notes

- `treemap` stays `skip`: no app needs it now.
- Colour is never the only signal: the list carries the numbers and the markers differ in shape.
