# #161 Streak, achievement badges and a completion stamp

- Issue: [#161](https://github.com/sirloinbh/design-system/issues/161)
- Branch: `feat/161-streak-badges`
- Related: epic #123, #162 (success checkmark and confetti), the [atlas map](../atlas-map.md)
- Release: minor

Consecutive days, milestones and finished tasks are shown with shared components, so apps stop drawing their own.

## Changes

| File                                                                                                                        | Content                                                                                                                      |
| --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `src/components/achievement/streak.tsx`                                                                                     | `Streak`: the count in words ("5 days streak", "No streak"), `best`, a `note`, and `week` marks with a spoken done or missed |
| `src/components/achievement/achievement-badge.tsx`                                                                          | `AchievementBadge`: earned (solid border, with a date) or locked (dashed border, "Locked")                                   |
| `src/components/achievement/completion-stamp.tsx`                                                                           | `CompletionStamp`: a rotated "Done" stamp with an optional date                                                              |
| `src/components/achievement/completed-text.tsx`                                                                             | `CompletedText`: a done task's label, crossed out, with a hidden "Done:"                                                     |
| `src/components/achievement/achievement.test.tsx`                                                                           | 9 tests: plural and zero counts, week marks, badge states, stamp, strikethrough                                              |
| `stories/Components/Achievements.stories.tsx`, `docs/ui-components.md`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/` | Stories, guidance, spec, 4 atlas rows now `have` (`completed-task-strikethrough` moved from `skip`)                          |

## Notes

- No color-only state anywhere, and no motion: these are still marks. Celebrations stay in #162.
- The flame and award icons come from `lucide-react` directly: `lib/icons.ts` has no meaning for them.
