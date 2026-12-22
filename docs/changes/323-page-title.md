# #323 Set the browser tab title on every page

- Issue: [#323](https://github.com/sirloinbh/design-system/issues/323)
- Branch: `feat/323-page-title`
- Parent: #320 UX building blocks for every app

Release: minor

## Changes - 2026-12-23

- `lib/use-page-title.ts`: `usePageTitle(title)` sets "<title> · <app name>" while the page is mounted and restores the app name on unmount. Titles are ranked (a page title beats the menu label whichever effect ran first); `AppNameContext` carries the app name from `AppShell`; `formatPageTitle` is exported.
- `AppShell` sets the title from the current menu item's label (`currentNavItem` in `nav-item.ts`, longest matching address, `activePaths` included) and provides the app name, so every app gets titles without code.
- `PageHeader` passes its `title` to `usePageTitle`; `tabTitle={false}` turns it off.
- Docs: `docs/ui-components.md` "Browser tab titles", `docs/ui-spec.md` `PageHeader`, `docs/layout.md`.

## Verification

- Tests: the hook sets, follows and restores the title; without an app name; a page title beats the menu label and the label returns on leaving; `AppShell` uses the nav label and the app name; `PageHeader` sets it and `tabTitle={false}` does not.
