# #108 Use 4px spacing steps in every kit component

- Issue: [#108](https://github.com/sirloinbh/design-system/issues/108)
- Branch: `fix/108-four-px-spacing`
- Related: project-standards#1221 (found while applying the spec in the apps), life-journal#288 ("Not changed" list)

Release: patch

## Changes — 2026-11-29

The user chose to fix every half-step padding, margin and gap in `src/`, not only the four components the issue named. Each one rounds up to the next 4px step; Markdown inline code drops its 2px instead, so it does not overlap the next line.

- **Named in the issue:** `ListToolbar` label to control `gap-2` (8px); `Heatmap` cells and weekday column `gap-1` (4px); `MonthCalendar` day cell `gap-1` and `td` `p-1`; `Markdown` inline code no vertical padding; `StatCard` icon box `p-2` and unit `ml-2`.
- **Also found by the grep:** `Badge` `py-1` (about 30px tall, was 26px); `Button` `sm` uses the base `gap-2` and `px-3` also with only an icon; `CardHeader`, `DrawerHeader`, `SheetHeader` `gap-2`; menu, select and combobox rows and group labels `py-2`; `Textarea` counter `gap-2`.
- **Not changed:** the `Switch` thumb offset `translate-x-0.5` and press area `after:-inset-3.5`, and `size-3.5` icons: they are positions and sizes, not spacing. The spacing rule in `docs/ui-spec.md` now says so.
- `docs/ui-spec.md`: the values above, rows 13 to 21 under "Values that changed the look (confirmed)", and the stale `RangeSummary` and `PeriodNav` lines (`mb-4`, `ml-2`, `text-meta`, as in the code since #69).
- New test `scripts/test/spacing-steps.test.mjs` fails on any half-step padding, margin or gap under `src/`.
- The delivery mirror and the showcase baselines are regenerated.

## Verification

- `npm run check`: passes (Tests 412 passed | 3 skipped; Storybook build completed).
- Showcase baselines rewritten in the pinned Playwright container: 92 images of Badge, Card, GoalLevels, Textarea with limit, ListToolbar, MonthCalendar, Heatmap, StatCard and the forms pattern; no other image changed.
