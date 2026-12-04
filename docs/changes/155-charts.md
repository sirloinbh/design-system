# #155 Line, area, bar and stacked bar charts

Release: minor

The kit charts cover what the apps need so that they can drop their own: money-ledger (recharts), plan-routine (own SVG) and health-log (lab trend).

## Change

| File                                                                         | Content                                                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/components/chart/chart-data.ts`                                         | `ChartPoint` allows `null` (a gap), `status` and `note`; `ChartSeries`; `axisOf`, `position`, `runs`, `totals`, `resolveSeries`                                                                                                                                                                  |
| `src/components/chart/chart.tsx`                                             | One drawing core for `LineChart`, new `AreaChart`, `BarChart` and new `StackedBarChart`: several series with a legend, a fixed or non-zero axis (`min`, `max`), gaps, a range `band`, status colours with notes, a pointer tooltip, `showTable`, `format`. The value axis is its own grid column |
| `chart.test.tsx`, `stories/Components/Charts.stories.tsx`, `docs/ui-spec.md` | Tests, stories and spec for the above                                                                                                                                                                                                                                                            |

## Notes

- Compatible: `data` and `valueLabel` still work. The value above each bar was removed; the tooltip and the table carry the values.
- Series differ by colour, line dash and marker shape. A chart palette token set is a possible follow-up.
- The drawn part stays `aria-hidden`; the markers and tooltip are pointer only, the table is the keyboard and screen reader path.
