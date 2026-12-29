# An app can guard the navigation of a search result (#404)

- Issue: [#404](https://github.com/sirloinbh/design-system/issues/404)
- Asked for by: sirloinbh/study-log#763

Release: minor

## Changes

- `SearchDialog` and `AppShell` take an optional `guardNavigation?: (leave: () => void) => void`, the same shape as `guard` from `useUnsavedChanges`. A chosen result, in the app or on another site, is passed to it instead of opening at once. Without the prop nothing changes.
- The guard is called after the search has closed and focus is back on what opened it. `useUnsavedChanges` remembers the focused element as the place to return to; called at once it would remember the search box, which is about to disappear, and "Keep editing" would leave focus nowhere.
- A refused address (`javascript:`, `data:`) never reaches the guard.

## Verification

- `search-dialog.test.tsx`: the page changes only after `leave`, for in-app and external results; closing without a choice asks nothing; with the real `useUnsavedChanges` dialog, "Keep editing" returns focus to the edited field and "Discard" opens the result.

## Limits

- The app passes its guard itself. Until a release with this change reaches study-log, its search still drops typed text.
- For a result on another site the browser may also show its own leave prompt, because `useUnsavedChanges` keeps the `beforeunload` warning while the form is dirty.
