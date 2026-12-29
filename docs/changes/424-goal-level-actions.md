# Row actions, a level choice and focus-safe buttons for goal levels (#424)

Release: minor

- Issue: [sirloinbh/design-system#424](https://github.com/sirloinbh/design-system/issues/424)
- `SubGoalList` takes `onEdit` and `onDelete`. Each adds a button to every row, named after the sub-goal. Delete does not ask first; the app opens a `ConfirmDialog` or offers Undo.
- `LevelResultEntry` takes `levels`. The level follows the measured day until the person picks one. `onSubmit` and `previewStatus` get the level too. When `onSubmit` returns a promise, the form empties itself after it resolves and keeps the input after it fails.
- The buttons of `LevelResultEntry` and `RevisionHistory` are `BusyButton`s, so the pressed button keeps focus while `busy`.
- Left to do after the kit release: use these on the Level page of project-standards and remove its own forms.
