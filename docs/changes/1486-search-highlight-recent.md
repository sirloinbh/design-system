# SearchDialog highlight and recent searches (sirloinbh/project-standards#1486)

Release: minor

## Why

study-log built a highlight and a recent-searches list for its History page only, because the managed `SearchDialog` rendered titles and snippets as plain text and had no empty-box state. The kit already has `SearchTermHighlight` and `RecentSearches`; the dialog now uses them.

## Changes

- `SearchDialog` and `AppShell`: `searchHighlight` wraps the query words in `<mark>` in each result's title and snippet; `searchRecentKey` (a localStorage key such as `study-log:search`) saves the search when a result is opened and lists recent searches while the box is empty, with Remove and Clear all. Both are off by default, so nothing changes for an app that sets neither.
- The result count was already announced politely (`role="status"`); unchanged.
- `search-dialog.test.tsx`: highlight on and off, a content snippet, saving, picking, removing, and no storage without a key.

## After the release

An app sets `searchHighlight` and `searchRecentKey="<app>:search"` on `AppShell`.

## Verification

`npm run check`.
