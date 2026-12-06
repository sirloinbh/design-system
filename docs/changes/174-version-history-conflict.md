# Version history and edit conflict notice (#174)

- Issue: [#174](https://github.com/sirloinbh/design-system/issues/174)
- Related: epic #127, [Atlas map](../atlas-map.md)
- Release: minor

## Changes

- `src/components/edit-history/version-history.tsx`: `VersionHistory`, the saved versions of one long text (journal, portfolio). Newest first, the current version marked in words, Restore (and optional View) per other row, named with its time.
- `src/components/edit-history/edit-conflict-notice.tsx`: `EditConflictNotice`, an alert for a save that found a newer version from another tab. Two choices, Load their version and Keep mine and overwrite; nothing runs until one is pressed.
- Tests, the story `Components/Risky actions and undo/EditHistory`, `docs/ui-components.md` section, two `docs/ui-spec.md` sections, and the map rows (`version-history`, `edit-conflict`; Totals 142, 45, 258).
- The server side (detect a conflict with a version check and answer 409) stays in the apps.

## Verification

`npm run check`; the story baselines come from the pinned container (one story).
