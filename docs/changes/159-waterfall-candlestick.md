# #159 Waterfall and candlestick charts

Release: minor

Money flow and price history get two small components, so the money apps and mock-trading stop drawing their own.

## Change

| File                                                                                                     | Content                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/chart/money-chart.tsx`                                                                   | `WaterfallChart` (start, gains, losses, totals) and `CandlestickChart` (open, high, low, close); a hidden drawing plus a table of the same numbers |
| `src/components/chart/chart-data.ts`                                                                     | `waterfallBars`: the running sum of the steps                                                                                                      |
| tests, `stories/Components/MoneyCharts.stories.tsx`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | 4 tests, two stories, atlas rows `waterfall-chart` and `candlestick-chart` now `have`                                                              |

## Notes

- Colour is never the only signal: a waterfall step shows its sign, and an up candle is hollow while a down candle is filled.
- Market colour conventions differ by country; the colours are theme tokens, so an app that wants red for up can pass nothing different today. Ask for a prop if an app needs it.
