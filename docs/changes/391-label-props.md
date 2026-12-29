# An app can set every text of four components (#391)

Release: minor

- Issue: [sirloinbh/design-system#391](https://github.com/sirloinbh/design-system/issues/391)
- `ConfirmDelete`: `title(name)`, `cancelLabel` and `workingLabel` (also on `ConfirmDialog`). `AutosaveIndicator`: `labels`. `KanbanBoard` and `SortableList`: `labels` with `help`, `grip` and `announce`. `RetryButton` and `LoadFailed`: `pendingLabel`; the button text could already be set.
- Chose props over a locale setting: the kit carries no second language, so apps in English do not download one.
- The defaults stay English, and no existing test changed.
- App step for job-hunt: pass Korean texts and update its browser tests.

## Verification

- A test per component sets every text, including those only a screen reader hears.
