# Common Layout

All 8 apps use the same screen skeleton and menu (#124). The only things that differ per app are the **app name and menu items**. The source is `src/components/layout/` in this repository. A release delivers it through the project-standards sync, together with the [common UI components](ui-components.md), to apps that have `features.ui` turned on.

## Structure

| File (app repo)                                         | Content                                                                                                                                                                                                                                              |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `frontend/src/components/layout/app-shell.tsx`          | `AppShell`: top bar, main menu (LNB), body (`<main id="main">`), footer, skip-to-content link                                                                                                                                                        |
| `frontend/src/components/layout/theme-toggle.tsx`       | Display mode menu (system setting, light, dark). `AppShell` does not render it in `darkOnly` apps                                                                                                                                                    |
| `frontend/src/components/search/search-dialog.tsx`      | `SearchDialog`: the top bar search over menus, pages and app content (#58), with `use-search-shortcut.ts` (`Ctrl+K`, `/`)                                                                                                                            |
| `frontend/src/components/layout/app-switcher.tsx`       | `AppSwitcher`: top bar menu that opens each of the 8 apps (#561). Hidden when the list has fewer than two apps                                                                                                                                       |
| `frontend/src/components/account-menu/account-menu.tsx` | `AccountMenu`: avatar button in the top bar with name, email, plan, "My account" and "Sign out" (#301). The app passes the session values, the account center address and a sign-out callback                                                        |
| `frontend/src/lib/ai-config.ts`                         | `AI_SHELL`, rendered from `features.aiShell`. The AI shell button (`ai-shell.tsx`) shows only when it is true; turn it on per app after shared-ai serves `/api/chat` (#612)                                                                          |
| `frontend/src/lib/apps.ts`                              | The app list (`APPS`) and this app's name (`CURRENT_APP`) and icon (`CurrentAppIcon`, a `lucide-react` icon named by the registry `icon` value), rendered at sync time from `registry/projects.json` and the root domain in `registry/platform.json` |
| `frontend/src/lib/theme.ts`                             | Read, apply, and save the mode (`theme` in `localStorage`). In `darkOnly` apps, reading always returns `dark`                                                                                                                                        |
| `frontend/src/lib/theme-config.ts`                      | The `DARK_ONLY` value rendered from the registry's `features.darkOnly` ([ADR-0003](adr/0003-dark-only-option.md))                                                                                                                                    |
| `frontend/public/theme-init.js`                         | A script that applies the saved mode before the first paint. `darkOnly` apps apply `dark` regardless of the saved value                                                                                                                              |
| `components/ui/dialog.tsx`                              | Modal                                                                                                                                                                                                                                                |
| `components/ui/sheet.tsx`                               | A panel that slides in from a screen edge (mobile menu)                                                                                                                                                                                              |
| `components/ui/drawer.tsx`                              | A panel that slides up from the bottom (vaul). Can be dismissed by dragging down                                                                                                                                                                     |
| `components/ui/dropdown-menu.tsx`                       | A menu opened from a button                                                                                                                                                                                                                          |

## Responsive rules

| Width              | Layout                                                                                                                                                            |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Below 768px (`md`) | The "Open menu" button on the left of the top bar opens the main menu as a left Sheet, with the other apps and the theme under it. Choosing a menu item closes it |
| 768px and above    | The main menu is fixed as a 240px left sidebar. The body takes the remaining width up to `--content-max`                                                          |

- **No bottom tabs.** The number of menu items differs per app, so they cannot be unified into bottom tabs (usually 3–5), while the Sheet menu works the same way regardless of the count. Frequently used actions are placed as buttons inside the page.
- **Notch safe area:** The top bar is offset by `env(safe-area-inset-top)`, the left and right by `safe-area-inset-left/right`, and the footer and Sheet/Drawer by `safe-area-inset-bottom` only. This takes effect only when `viewport-fit=cover` is in `index.html`.
- The top bar holds only the app icon (a link to the home screen, named and titled with the app name, at least 44px square), the search button, app-specific actions (`actions`), the app switcher, and the display mode menu. Below `md` the app switcher and the display mode are in the menu sheet, under the pages, because a 360px phone has no room for every control (#389); with a bottom tab bar an "Apps and theme" button in the bar opens that sheet. The switcher is a dropdown of links (`https://<subdomain>.<rootDomain>/`) that marks the current app; the sign-in account and sign-out stay in `actions` (`AccountActions`), so there is no separate user menu yet. Each page writes its own page title (`h1`).
- **Offline banner (#321):** `AppShell` renders `OfflineBanner` right under the top bar. It shows "You are offline" while the device has no connection and "Back online" for a few seconds after it returns; online it takes no space.
- **Tab title (#323):** `AppShell` sets the browser tab title to "<current menu label> · <app name>"; a page overrides it with `usePageTitle(title)`, and `PageHeader` does so from its h1 text.
- **New version prompt (#322):** `AppShell` renders `UpdatePrompt` under the top bar. After a deploy it shows "A new version is ready" with "Reload" and "Later"; it checks `/index.html` for a new hashed entry script every five minutes and when the tab becomes visible.
- **Render crashes (#382):** a page that throws shows the error screen inside the frame. Pass `onError(error, info)` to report it.
- **Search (#58):** the "Search this app" button opens `SearchDialog`, which is also opened by `Ctrl+K` / `Cmd+K` and by `/` (not while typing in a field). It finds the `nav` items (Menus), the optional `pages` list (Pages: `title`, `path`, `keywords`) and the optional `searchContent(query, signal)` results (Content: `title`, `href`, `kind`, `snippet`). Content search waits 250 ms after typing and aborts the previous request, so `searchContent` must stop when `signal` aborts. An app that passes neither still searches its menus. The arrows move, `Enter` opens, `Esc` closes and returns focus to the opener. A result opens only a web address (http, https) or a path in the app; any other scheme is ignored. With `guardNavigation` (the `guard` from `useUnsavedChanges`, #404) a chosen result asks before it leaves a form with unsaved changes. The scope is one app.

## Menu order (every app)

The `nav` list given to `AppShell` has the same order in every app (user requirement, 2026-11-26, #1128):

| Position | Item                  | Notes                                                                                                   |
| -------- | --------------------- | ------------------------------------------------------------------------------------------------------- |
| 1        | Day log               | The start page `/`. For an app with no natural day log, the app card picks the start page with the user |
| 2 to n-2 | The app's other pages | In the app's own order                                                                                  |
| n-1      | Dashboard             | Holds the week and 12-week views behind a period choice                                                 |
| n        | Settings              | Always last (bottom of the menu)                                                                        |

- **Week and 12 weeks are not menu items.** They live inside Dashboard (user requirement, 2026-11-28, #59). Dashboard shows one period at a time and the user picks it with a `SegmentedControl` or `PeriodNav`. The old week and 12-week paths redirect to Dashboard so saved links keep working.
- An app without a Dashboard or Settings page leaves it out; the order of the remaining items does not change.
- The first item points to `/` and the last item is Settings. No automatic check exists: an app's `nav` is plain code and parsing it would be fragile, so the order is checked in the app card and in review.
- Each app has a card for this order (#1128 lists them); the card also updates the app's tests and e2e that click menu items by position.

## What was decided and why

- **`AppShell` instead of the shadcn/ui Sidebar:** The Sidebar has many features, such as collapsing, icon mode, and cookie persistence, and is about 700 lines. The apps need only a fixed sidebar and a mobile Sheet, so it was built short with the same tokens (`sidebar-*`) and the Sheet component.
- **NavigationMenu was not included.** This is because the top bar holds no menu and the main menu is unified into a single LNB. If it becomes necessary, open an issue in the central repo.
- **Drawer moves focus inside when it opens.** The default in vaul 1.1 leaves focus on the button, so keyboard users Tab out of the open drawer. Our `Drawer` changes the `autoFocus` default to `true`.
- **The flash-prevention script is an external file.** A plain `<script src="/theme-init.js">` at the very top of `<head>` runs before the first paint. No inline script is used, so a CSP is easier to add later.

## Applying it to an app

The scaffold creates all of this for a new app. For an existing app, do the following when turning on `features.ui` (#126).

1. Dependencies: the packages from [common UI components](ui-components.md#turning-it-on-for-an-app) (including `vaul`, with user approval, `--ignore-scripts`). `react-router` must also be present.
2. At the very top of `<head>` in `frontend/index.html` (right after `<meta charset>`):
   ```html
   <script src="/theme-init.js"></script>
   ```
3. At the app root, wrap the pages with `AppShell`. Menu items use the paths from the `pages` object ([directory and routing rules](https://github.com/sirloinbh/project-standards/blob/main/docs/directory-rules.md)).
   ```tsx
   const nav: NavItem[] = [
     { to: pages.today, label: 'Today', icon: NotebookPenIcon }, // the day log, path `/`
     { to: pages.dashboard, label: 'Dashboard', icon: LayoutDashboardIcon },
     { to: pages.settings, label: 'Settings', icon: SettingsIcon }, // always last
   ];
   <AppShell appName="<registry displayName>" nav={nav}>
     <Routes>…</Routes>
   </AppShell>
   <Toaster />
   ```
   To show headings in the sidebar and the menu sheet, give neighbouring items the same `group` (`{ to: pages.plan, label: 'Plan', group: 'Plan' }`); a list without groups stays flat, and the bottom tab bar and the rail ignore it (#262).
4. In the UI test setup (`src/test/setup.ts`), add a stand-in for `window.matchMedia`. jsdom does not have it, and toasts and the drawer read it (see the scaffold).

## Verified results (2026-10-22)

Verified with a virtual slot 99 app (workout-memo's installed copy + approved packages).

- 37 component tests, `tsc`, ESLint, and `vite build` pass
- 12 Chrome keyboard checks pass: the first Tab goes to the skip-to-content link, opening and closing the menu Sheet and focus return, Tab cycling inside a modal and Escape, opening the drawer (focus moves) and closing it, dropdown, switching to dark mode by keyboard, the saved mode persisting after reload, current page indication (`aria-current`)
- Horizontal overflow: 0px at 360, 768, and 1280px, in both light and dark
- Text contrast: minimum 4.74:1 in light, minimum 6.94:1 in dark

|                 | Light                                              | Dark                                             |
| --------------- | -------------------------------------------------- | ------------------------------------------------ |
| 360px           | ![360 light](ui-components/layout-360-light.png)   | ![360 dark](ui-components/layout-360-dark.png)   |
| 360px menu open | ![360 menu](ui-components/layout-360-menu.png)     |                                                  |
| 768px           | ![768 light](ui-components/layout-768-light.png)   | ![768 dark](ui-components/layout-768-dark.png)   |
| 1280px          | ![1280 light](ui-components/layout-1280-light.png) | ![1280 dark](ui-components/layout-1280-dark.png) |
