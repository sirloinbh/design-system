# #109 Add the Level menu components

- Issue: [#109](https://github.com/sirloinbh/design-system/issues/109)
- Branch: `feat/109-goal-level-components`
- Related: sirloinbh/project-standards#1256 (tracking), #1253 (epic), [ADR-0032](https://github.com/sirloinbh/project-standards/blob/main/docs/adr/0032-goal-levels.md) (the goal-level model)
- Release: minor

## Changes — 2026-11-29

New folder `src/components/goal-level/`. The components take computed, formatted values as props and import nothing outside the kit, so the kit gains no runtime package; the apps compute with `@sirloinbh/goal-levels`.

- `level-format.ts`: `LevelStatus` (over, met, partial, missed), `statusText`, `levelName` ("Lv3"), `levelPeriod` (shows the day before the exclusive end), `daysLeftText` ("N days left", "Last day", "Ended").
- `level-status.tsx`: `LevelStatusBadge` with a "Late" badge, and "Not recorded" when there is no result so an empty level never looks missed.
- `level-ladder.tsx`: `LevelLadder`, an ordered list named by the goal; the current level has `aria-current="step"`, and every item has the id `lv<n>` for links such as `/level#lv3`. Lv0 reads "Baseline".
- `level-card.tsx`: `LevelCard` with the target and actual, the status, a `ProgressBar` capped at 100 % whose text gives the real rate ("125% of target"), days left, and linked goals marked "Needed first" or "Related".
- `level-result-entry.tsx`: `LevelResultEntry`, a form with `NumberInput` and `DateField` (default today in Asia/Seoul, no future date). It refuses an empty value or a bad date with linked field errors, previews the status through `previewStatus`, and calls `onSubmit({ value, date })`.
- `revision-history.tsx`: `RevisionHistory`, newest first as given, with old (`del`) and new (`ins`) values, version, level or "Whole goal", reason, and an optional re-plan button. Without changes it says the plan is the original version 1.
- `sub-goal-list.tsx`: `SubGoalList`, sections per 12-week plan or review week with "N of M done", checkboxes named by their label, measured targets with a status badge, and read-only mode without `onToggle`.
- Tests: 11 in `goal-level.test.tsx` with made-up numbers. Stories under `Components/GoalLevels`. Row in `docs/ui-components.md`.

## Verification

- `npm run check`: passes (Tests 410 passed | 3 skipped; Storybook build completed).
- Showcase checks for the 7 new stories in the pinned Playwright container (`linux/amd64`): 28 passed (accessibility, 12px floor, English only, screenshots). The first run found a contrast failure of muted text on the current row's `bg-accent`; the current row now uses `border-primary ring-1 ring-primary` instead. The 28 new baselines are committed. The 4 baselines of the `Guidelines/UiComponents` docs page are updated for the new `docs/ui-components.md` row. Under amd64 emulation the axe scan of that long page times out, so they were rewritten by a temporary spec with the same screenshot steps and no axe step; CI runs the full check.
