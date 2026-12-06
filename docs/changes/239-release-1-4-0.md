# #239 Release v1.4.0: CHANGELOG

Release: none

Adds the `## 1.4.0` section to `CHANGELOG.md`: every card merged after the 1.3.0 release PR (#192), grouped by area, and recounts the Totals line of `docs/atlas-map.md`.

## Change

| File                | Content                                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| `CHANGELOG.md`      | The 1.4.0 section: a summary by area and the list of change records from `node scripts/release-plan.mjs` |
| `docs/atlas-map.md` | The Totals line counted from the table                                                                   |

## Notes

- No app changes are needed (minor release).
- The user pushes the tag `v1.4.0` on the merge commit.
- Updated 2026-12-06: the DateStepper fix (#247, PR #248) ships in 1.4.0 (no 1.3.1), so the section has a `Fixed:` list. The cards merged since (#130, #136, #145, #152, #161, #169, #241, #247) are in the summary and the list, and the Totals line is main's (138, 49, 258).
