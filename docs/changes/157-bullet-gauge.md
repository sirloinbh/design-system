# #157 Bullet chart and gauge for goal progress

Release: minor

Progress toward a target gets two small components, so apps stop drawing their own.

## Change

| File                                                                                                    | Content                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/chart/goal-chart.tsx`                                                                   | `BulletChart` (value bar, target line, quality bands) and `Gauge` (half circle with an optional target tick); both are named `role="meter"` with a spoken value |
| tests, `stories/Components/GoalCharts.stories.tsx`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | 8 tests, four stories, spec sections, atlas rows `bullet-chart` and `gauge` now `have`                                                                          |

## Notes

- `progress-ring` stays `skip`: the Gauge and the existing ProgressBar cover it.
- The target is a line or tick, not only a colour. The drawing is hidden from screen readers; the meter carries the value.
