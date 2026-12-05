# #150 Grouped list and timeline

Release: minor

Records by day or category get a grouped list with sticky headings, and histories get a timeline. `description-list` was already in the kit (#75).

## Change

| File                                                                                                                                      | Content                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/list/grouped-list.tsx`                                                                                                    | `GroupedList` and `GroupedListGroup`: a named section per group, a sticky real heading (h2 to h4, optional count) and a `List`  |
| `src/components/list/timeline.tsx`                                                                                                        | `Timeline` (an `ol`) and `TimelineItem`: title, `<time>`, optional detail, a decorative dot with a `tone` and a spoken `status` |
| tests, `stories/Components/GroupedListTimeline.stories.tsx`, `docs/ui-spec.md`, `docs/atlas-map.md`, `docs/ui-components.md`, `delivery/` | 2 tests, two stories, spec sections, atlas rows `timeline`, `grouped-list` and `activity-feed` now `have`                       |

## Notes

- Colour is never the only signal: the timeline `status` is read before the title.
- A virtualized list for very long histories stays with #153.
