# Changelog

One section per release of this repository (the package `@sirloinbh/design-tokens` has its own changelog in `packages/design-tokens/`). Add the section in the release PR, newest first, using `node scripts/release-plan.mjs` for the version and the draft. How a release works: [docs/release.md](docs/release.md).

## 1.13.0

App changes: none needed (minor).

- **Needs `@sirloinbh/design-tokens` 1.3.0.** Publish it first and pin it together with this release. With 1.2.0 a destructive button in dark mode has white text on a lighter red (2.89:1), and the focus ring and control borders stay faint.
- **Looks different without code:** a stronger focus ring and control borders, dark text on red in dark mode, no motion in overlays when the device asks for less, and a "More" tab that looks current on a page without a tab. An app that used `bg-input/30` as a fill now gets a lighter one; use `bg-foreground/5`.
- **Behaves differently without code:** an upload may take 10 minutes instead of 30 seconds. AI requests end after a time limit. A destructive AI approval starts on Refuse. `LevelResultEntry` refuses a value or date outside its limits. At its limit the `TagInput` field is read-only instead of disabled.
- **Check the tests of an app** that look up a day with content in `MonthCalendar` by its date alone: the name now includes the content. The names of AI proposal values changed from "WeightKg" to "Weight kg" in Quick capture.
- **New and optional:** `reportUnauthorized()` for direct `fetch` calls, `onError` on `AppShell`, an idempotency key in `useAction`, `hasOwnDelete` on `SwipeToDelete`, `count`, `more.always` and `more.active` on `BottomTabBar`, `navigate` on `useUnsavedChanges`, text props on four components, and row actions on `SubGoalList`.
- **Deprecated:** `valueLines` in `lib/ai-capture`; use `valueRows`.

- The release plan does not miss a kit fix marked none (#350) (none; docs/changes/350-release-plan-none.md)
- Escape cancels a pointer drag in Sortable (#358) (patch; docs/changes/358-sortable-escape-drag.md)
- Month range, Markdown numbers and faster tables (#359, #361, #366) (patch; docs/changes/359-kit-details.md)
- LevelResultEntry checks what was typed (#360) (patch; docs/changes/360-level-result-validation.md)
- toastWithUndo: delete first, restore on undo (#364) (patch; docs/changes/364-undo-guidance.md)
- A retried write keeps its own key (#365) (minor; docs/changes/365-retry-safe-writes.md)
- TagInput and MultiSelect keep focus and chips (#367) (minor; docs/changes/367-chip-focus.md)
- Showcase tests wait for the story, not for a quiet network (#368) (none; docs/changes/368-showcase-waits.md)
- One component list, and a declared test package (#369, #378) (none; docs/changes/369-component-table.md)
- The highlighted option stays in view (#372) (patch; docs/changes/372-scroll-active-option.md)
- A stray key press no longer approves a permanent change (#373) (patch; docs/changes/373-tool-approval-focus.md)
- Focus returns after a recent search and a closed confirm dialog (#374) (patch; docs/changes/374-return-focus.md)
- The focus ring and control borders reach 3:1 (#375) (minor; docs/changes/375-focus-ring-contrast.md)
- A calendar day says what it holds (#376) (patch; docs/changes/376-calendar-day-name.md)
- Every text color is readable on its background (#377) (patch; docs/changes/377-dark-destructive-contrast.md)
- The strictest type check uses the shared preset (#379) (none; docs/changes/379-strictest-preset.md)
- Uploads get 10 minutes instead of 30 seconds (#380) (minor; docs/changes/380-upload-timeout.md)
- AI requests that end, and proposals people can read (#381, #388) (minor; docs/changes/381-ai-requests.md)
- AppShell reports a page crash (#382) (minor; docs/changes/382-shell-on-error.md)
- The text checks see overlays and docs pages (#383) (none; docs/changes/383-overlay-text-checks.md)
- Correct stale paths and statements in the docs (#384) (none; docs/changes/384-stale-docs.md)
- The app switcher and the dark-only variant run in tests and the showcase (#385) (patch; docs/changes/385-app-switcher-dark-only.md)
- Direct fetch calls can report a 401 (#387) (minor; docs/changes/387-report-unauthorized.md)
- An app can set every text of four components (#391) (minor; docs/changes/391-label-props.md)
- The AI shell links to the consent page (#399) (minor; docs/changes/399-consent-link.md)
- The showcase check runs in two shards with 4 workers (#403) (none; docs/changes/403-faster-showcase.md)
- Row actions, a level choice and focus-safe buttons for goal levels (#424) (minor; docs/changes/424-goal-level-actions.md)
- Undo by keyboard over a panel, and a palette that fits a phone (#446, #447) (patch; docs/changes/446-overlay-toast-and-palette.md)
- Overlays open and close without motion when the device asks for it (#449) (patch; docs/changes/449-reduced-motion.md)
- The date in the result form has a visible label (#454) (patch; docs/changes/454-date-label.md)
- Current lint and TypeScript packages, and the managed files checked in CI (#456) (none; docs/changes/456-lint-type-packages.md)
- Packages without known vulnerabilities (#457) (none; docs/changes/457-package-warnings.md)
- Tab counts, an always-there More, and a leave guard for links and Back (#460) (minor; docs/changes/460-study-log-shared-parts.md)
- One Delete button in a swipe row that has its own (#463) (minor; docs/changes/463-one-delete-per-swipe-row.md)
- Release 1.13.0 (#468) (patch; docs/changes/468-release-1-13-0.md)

## 1.12.0

App changes: none needed (minor). Contains the fixes of 1.11.1 too, so an app can go from 1.11.0 straight to this release.

- **Check the browser tests of an app at phone width.** Under 768px the theme and the app switcher are no longer in the top bar. They are in the menu, or behind "Apps and theme" when the app uses the bottom tab bar. A test that presses "Theme" or "Switch app" on a phone screen has to open that first.
- **Needs `@sirloinbh/design-tokens` 1.2.0.** Publish and pin it before, or together with, this release. With 1.1.1 the text on destructive buttons and badges has the wrong color (#351); earlier kit releases have the same gap.
- **New and optional:** `guardNavigation` lets an app ask before a search result leaves the page, for example with unsaved changes.
- **Behaves differently without code:** a touch now scrolls a `BrushChart`, and a period is picked with two taps. `Sortable` and `KanbanBoard` call `onChange` once when a keyboard move is dropped, not on every arrow key. `SearchDialog` opens only http, https and in-app addresses.
- **Fixed:** `PullToRefresh` on real touch screens, pasted decimals in `MaskedInput`, focus after an `InlineEdit` save, spaces in the list search, content lost by `AdaptivePanel` and Quick capture, Quick capture input that was cleared when a record failed, and charts with many points on a phone.

- The release checks run apart from the App key (#348) (none; docs/changes/348-release-jobs.md)
- The package checks run without the write token (#349) (none; docs/changes/349-publish-jobs.md)
- SearchDialog opens only web addresses (#352) (patch; docs/changes/352-search-result-addresses.md)
- PullToRefresh works on a real touch screen (#353) (patch; docs/changes/353-pull-to-refresh-touch.md)
- MaskedInput cuts pasted decimals and passes its ref on (#355) (patch; docs/changes/355-masked-input-decimals.md)
- BrushChart lets a touch scroll, and a drag ends wherever it is released (#356) (patch; docs/changes/356-brush-chart-touch.md)
- BarChart and BrushChart stay readable with many points (#357) (patch; docs/changes/357-many-points.md)
- AdaptivePanel keeps its content when the screen crosses 768px (#362) (patch; docs/changes/362-adaptive-panel-breakpoint.md)
- Quick capture keeps its state when the AI panel closes (#363) (patch; docs/changes/363-capture-state.md)
- The showcase unit tests run in npm test (#370) (none; docs/changes/370-showcase-unit-tests.md)
- InlineEdit leaves focus where the person moved it (#371) (patch; docs/changes/371-inline-edit-focus.md)
- A space typed in the list search stays (#386) (patch; docs/changes/386-list-search-space.md)
- The top bar fits a phone with the account menu and the AI button (#389) (minor; docs/changes/389-top-bar-phone.md)
- Sortable and KanbanBoard report a keyboard move once, on drop (#390) (patch; docs/changes/390-keyboard-drop-once.md)
- design-tokens 1.2.0, and its content cannot change under a version (#351) (none; docs/changes/351-design-tokens-1-2-0.md)
- One accessibility scan at a time in the showcase test (#401) (patch; docs/changes/401-showcase-axe-collision.md)
- An app can guard the navigation of a search result (#404) (minor; docs/changes/404-guard-search-navigation.md)
- Quick capture keeps what was not recorded (project-standards#1870) (patch; docs/changes/1870-capture-failed-input.md)
- The kit compiles under the strictest preset again, and check tests it (#379) (patch; docs/changes/379-strictest-kit-types.md)
- #418 Release 1.12.0 (none; docs/changes/418-release-1-12-0.md)

## 1.11.1

App changes: none needed (patch). On a page the browser has translated, a shared button that shows its spinner (`ConfirmDialog`, `BusyButton`, `RetryButton`, `LoadMore` and four more) no longer blanks the app. The same goes for shared components whose text comes and goes, such as the offline banner in every app on `AppShell`, `AutosaveIndicator`, the `Textarea` counter and `UploadQueue`.

- #339 Keep the page when a translated button shows its spinner (patch; docs/changes/339-translated-spinner.md)
- #340 Keep the page when translated text is removed (patch; docs/changes/340-translated-text-removal.md)
- #342 Release 1.11.1 with the translated button fix (none; docs/changes/342-release-1-11-1.md)

## 1.11.0

App changes: none needed (minor). Every app on `AppShell` gets these without code: an offline banner under the top bar, a "new version is ready" prompt with "Reload" after a deploy, the browser tab title from the current menu item (or the page's `PageHeader`), and tooltips on the top bar icon buttons. Apps can adopt the rest in their own screens: `IconButton` (one label for the accessible name and the tooltip) and `Tooltip`, which now work anywhere without a provider; `RelativeTime` and `formatRelative` ("3 min ago", full date on hover); `usePageTitle`; and `SessionTimeoutWarning` with `useSessionTimeout`, which needs the session expiry time that apps do not receive yet (follow-up outside this repository). A delay set on a `TooltipProvider` no longer reaches the tooltips under it; pass `delayDuration` on the `Tooltip` instead.

- #321 Offline banner in every app (minor; docs/changes/321-offline-banner.md)
- #322 Prompt to reload after a new version is deployed (minor; docs/changes/322-update-prompt.md)
- #323 Browser tab title on every page (minor; docs/changes/323-page-title.md)
- #324 Warning before the session ends, kit side (minor; docs/changes/324-session-timeout-warning.md)
- #325 IconButton and tooltips on the top bar icon buttons (minor; docs/changes/325-icon-button-tooltip.md)
- #326 Recent times as relative time (minor; docs/changes/326-relative-time.md)
- #333 Tooltips on the remaining top bar icon buttons (patch; docs/changes/333-top-bar-tooltips.md)
- #335 Tooltips and IconButton work without a TooltipProvider (patch; docs/changes/335-tooltip-provider.md)
- #337 Release 1.11.0 (none; docs/changes/337-release-1-11-0.md)

## 1.10.0

App changes: none needed (minor). Every app on `AppShell` gets two things without code: a page that throws while rendering shows "Something went wrong" with "Reload page" inside the app frame (`AppErrorBoundary`), and a small spinner in the top bar while any request through `lib/api` runs over 300 ms. Apps can then adopt the rest in their own screens: `RequestErrorScreen` to pick the failure screen from an error (with the new `SessionExpired` and `ServerError`), `background: true` on polling requests, `trackActivity` for other async work, and `useAction` with `toastError` for button actions.

- #312 Error pages for each failure situation, and render crashes caught (minor; docs/changes/312-error-pages.md)
- #313 A loading spinner for every request and async wait (minor; docs/changes/313-activity-spinner.md)
- #314 Messages after button actions (minor; docs/changes/314-action-messages.md)
- #318 Release 1.10.0 (none; docs/changes/318-release-1-10-0.md)

## 1.9.1

App changes: none needed (patch).

- #305 AccountMenu retries a new image and links only safe addresses (patch; docs/changes/305-account-menu-hardening.md)
- #307 SwipeToDelete no longer swallows clicks inside the row (patch; docs/changes/307-swipe-capture-after-move.md)

## 1.9.0

App changes: none needed (minor). An app adds the new `AccountMenu` to its top bar itself (sirloinbh/project-standards#1597).

- #289 #290 Two small fixes in the file helpers (patch; docs/changes/289-download-blob-revoke.md)
- Make the feedback button reopen test independent of timing (#292) (patch; docs/changes/292-feedback-button-test-timing.md)
- #295 Drag between stacked Kanban columns (none; docs/changes/295-kanban-stacked-drag.md)
- #296 DataTable ignores selected rows that no longer exist (none; docs/changes/296-datatable-stale-selection.md)
- #297 Touch actions: stuck swipe drag and long press after unmount (none; docs/changes/297-touch-actions-state.md)
- #301 AccountMenu component (minor; docs/changes/301-account-menu.md)

## 1.8.0

App changes: none needed (minor). An app turns on the new options itself: `renderOption` on `Combobox`, and `showTotal` and `variant="line"` on `BrushChart`.

- #264 `BrushChart` options `showTotal={false}` (no sum in the status line) and `variant="line"` (brush a line chart) (`docs/changes/264-brush-line-no-total.md`)
- #281 `Combobox` option `renderOption` draws each suggestion, for example with `SearchTermHighlight` (`docs/changes/281-combobox-render-option.md`)
- #283 The hover card test waits instead of sleeping a fixed time, with no change in behaviour (`docs/changes/283-hover-card-test-timing.md`)

## 1.7.0

App changes: none needed (minor). An app turns on the new options itself: `group` on `NavItem`, `showFileName` on `FileField`, `valueLabels` on `ScoreField`, and the new `FeedbackButton`.

- #262 `NavItem` option `group`: neighbouring items with the same group get one heading in the sidebar and the menu sheet (`docs/changes/262-nav-group-headings.md`)
- #269 `FeedbackButton`: a dialog with a category and a message that calls the app's `sendFeedback` (sirloinbh/project-standards#1328) (`docs/changes/269-feedback-button.md`)
- #270 `FileField` option `showFileName` shows the chosen file name (`docs/changes/270-filefield-name.md`)
- #271 `ScoreField` option `valueLabels` names each value (`docs/changes/271-scorefield-labels.md`)
- #280 The kit's version history test compiles under the strictest tsconfig preset, with no change in behaviour (`docs/changes/280-strictest-edit-history-test.md`)

## 1.6.1

App changes: none needed (patch).

- #263 The kit's AI shell test compiles under the strictest tsconfig preset, with no change in behaviour (`docs/changes/263-ai-shell-test-strictest.md`)

## 1.6.0

App changes: none needed (minor). An app turns on the new options itself: `searchHighlight` and `searchRecentKey` on `AppShell`.

New components and options:

- `AppShell` options `searchHighlight` (marks the query words in each search result) and `searchRecentKey` (recent searches while the box is empty, with Remove and Clear all) (sirloinbh/project-standards#1486) (minor; `docs/changes/1486-search-highlight-recent.md`)
- `SearchScopeTabs`: result scopes with a count per tab and a polite status (#237) (minor; `docs/changes/237-search-scope-tabs.md`)
- `VersionHistory` for the saved versions of a long text and `EditConflictNotice` for a save that found a newer version from elsewhere (#174) (minor; `docs/changes/174-version-history-conflict.md`)

## 1.5.0

App changes: an app that mounts its own fixed bottom tab bar can set `navigation="bottom-tabs"` on `AppShell` and delete its spacer element after the sync; no other app change is needed (minor).

- Quick capture inside the AI shell (sirloinbh/project-standards#1313) (minor; `docs/changes/1313-ai-shell-capture.md`)
- `AppShell` option `navigation="bottom-tabs"` for apps with their own bottom tab bar: the sidebar stays from md, the header menu button is hidden under md, and the content column reserves the bar's room so a short phone page does not scroll; `adaptive` reserves it too (sirloinbh/project-standards#1487, #1497) (minor; `docs/changes/1487-appshell-bottom-tabs.md`)

## 1.4.1

App changes: none needed.

- #249 The kit compiles under the strictest tsconfig preset, with no change in behaviour (`docs/changes/249-strictest-clean.md`)
- #251 The theme switcher tests skip in a dark-only app, so the 1.4.0 release check passes in workout-memo (`docs/changes/251-theme-test-dark-only.md`)

## 1.4.0

The kit grows from the UI Pattern Atlas map: more charts, lists, inputs, feedback, navigation, AI shell and settings components. App changes: none needed (minor). Apart from the DateStepper fix below, nothing that exists changes behaviour; apps receive the new files and adopt them card by card. Every new component names its Atlas pattern in `docs/ui-spec.md`, has Vitest tests and showcase stories, and keeps colour from being the only signal.

New components:

- Charts: `KpiCard` and `Sparkline` (#154), `BulletChart` and `Gauge` (#157), `DonutChart` and `WaffleChart` (#158), `WaterfallChart` and `CandlestickChart` (#159), `BrushChart` to narrow a linked list to a period (#160). The existing `Heatmap` can now be picked: `selected` and `onSelect` make its days buttons with arrow-key movement and a readout line (#156).
- Lists and tables: row selection with bulk actions in `DataTable` (#149), `GroupedListGroup` with sticky headings and `Timeline` (#150), a virtualized list for long histories (#153), swipe to delete, long press and pull to refresh (#151).
- Inputs: `RadioGroup`, radio cards, `Slider` and a range slider (#186), `MultiSelect` and `TagInput` (#144), date range, quick date chips and a month picker (#142), masked input for money and units (#143), a recurrence picker (#146), file upload with a queue and preview (#147).
- Feedback and states: toast helpers (#137), inline form validation with an error summary (#138), a delayed spinner and optimistic updates (#139), empty and no-results states (#140), error, offline, not-found and permission screens (#141), a success checkmark and confetti (#162), motion tokens and transitions (#163), trash with restore (#172), an unsaved-changes guard and type-to-confirm (#173).
- Navigation and layout: `StickyActionBar`, `ScrollShadows` and `BackToTop` (#132), dashboard grids (#133), an adaptive bottom sheet and drawer (#134), `CommandPalette` and `ShortcutsModal` (#135), search suggestions (#170) and search filters (#171).
- AI shell: a rebuilt chat with streaming text (#164), tool approval and agent steps (#165), suggested prompts, context pills, feedback and regenerate (#166).
- Settings and permissions: `SettingsGroup`, `SettingsRow`, `ThemeSwitcher` and `NotificationSettings` (#167), `PermissionPriming`, `PermissionRecovery` and `useNotificationPermission` (#168).
- More: a sortable list and kanban board (#152), inline edit with an autosave indicator (#145), streak and achievement badges with a completion stamp (#161), `WelcomeScreen`, `SetupChecklist`, `CoachMark` and `WhatsNew` (#169), and one set of small overlays for popover, tooltip, hover card and menus (#136).

Fixed:

- DateStepper no longer overflows at 320px width; the date label shrinks and truncates instead of pushing the buttons out (#247, PR #248, merge d6bfe72).

Changes:

- #129 Pattern selection rules in the guidelines and the UX audit skill (minor; docs/changes/129-pattern-selection-rules.md)
- #130 Retitle the Achievements story (patch; docs/changes/130-achievements-title.md)
- #130 Group the showcase by Atlas category and link each story to its pattern (minor; docs/changes/130-showcase-categories.md)
- #132 Add StickyActionBar, ScrollShadows and BackToTop (minor; docs/changes/132-scroll-aids.md)
- #133 Add dashboard grids and layout (minor; docs/changes/133-dashboard-layout.md)
- #134 Add an adaptive bottom sheet and drawer panel (minor; docs/changes/134-adaptive-panel.md)
- #135 Add CommandPalette and ShortcutsModal (minor; docs/changes/135-command-palette.md)
- #136 Unify popover, tooltip, hover card, dropdown and context menus (minor; docs/changes/136-small-overlays.md)
- #137 Add toast helpers for saves, undo and progress (minor; docs/changes/137-toasts.md)
- #138 Inline validation and an error summary for forms (patch; docs/changes/138-form-errors.md)
- #139 Delayed spinner and optimistic update helpers (patch; docs/changes/139-loading-helpers.md)
- #140 Empty, no-results and no-filter-results states (patch; docs/changes/140-empty-variants.md)
- #141 Error, offline, not-found and permission-denied screens (patch; docs/changes/141-error-screens.md)
- #142 Date range, quick date chips and month picker (minor; docs/changes/142-date-range-month.md)
- #143 Masked input for money and units (minor; docs/changes/143-masked-input.md)
- #144 Add MultiSelect and TagInput (minor; docs/changes/144-multi-select.md)
- #145 Inline edit with an autosave indicator (minor; docs/changes/145-inline-edit.md)
- #146 Add a recurrence picker for repeating schedules (minor; docs/changes/146-recurrence-picker.md)
- #147 Add file upload with a queue and preview (minor; docs/changes/147-file-upload.md)
- #149 Row selection with bulk actions (minor; docs/changes/149-row-selection.md)
- #150 Grouped list and timeline (minor; docs/changes/150-grouped-list-timeline.md)
- #151 Add swipe to delete, long press and pull to refresh for touch (minor; docs/changes/151-touch-actions.md)
- #152 Sortable list and kanban board (minor; docs/changes/152-sortable-kanban.md)
- #153 Add a virtualized list for long histories (minor; docs/changes/153-long-list.md)
- #154 Add KpiCard and Sparkline (minor; docs/changes/154-kpi-card.md)
- #156 Pickable calendar heatmap (minor; docs/changes/156-calendar-heatmap.md)
- #157 Bullet chart and gauge for goal progress (minor; docs/changes/157-bullet-gauge.md)
- #158 Donut and waffle charts for shares (minor; docs/changes/158-donut-waffle.md)
- #159 Waterfall and candlestick charts (minor; docs/changes/159-waterfall-candlestick.md)
- #160 Chart brushing to narrow a linked list (minor; docs/changes/160-chart-brushing.md)
- #161 Streak, achievement badges and a completion stamp (minor; docs/changes/161-achievements.md)
- #162 Success checkmark, confetti and a reduced-motion helper (minor; docs/changes/162-success.md)
- #163 Motion tokens and page, expand and stagger transitions (minor; docs/changes/163-motion.md)
- #164 Rebuild the AI shell chat with streaming text and a thinking indicator (minor; docs/changes/164-ai-chat.md)
- #165 Show tool approval and agent steps in the AI shell (minor; docs/changes/165-agent-steps.md)
- #166 Add suggested prompts, context pills, response feedback and regenerate (minor; docs/changes/166-ai-assist.md)
- #167 Add SettingsGroup, SettingsRow, ThemeSwitcher and NotificationSettings (minor; docs/changes/167-settings-list.md)
- #168 Add PermissionPriming, PermissionRecovery and useNotificationPermission (minor; docs/changes/168-permission-priming.md)
- #169 Add WelcomeScreen, SetupChecklist, CoachMark and WhatsNew (minor; docs/changes/169-onboarding.md)
- #170 Add search suggestions, recent searches and highlighted matches (minor; docs/changes/170-search-suggestions.md)
- #171 Add search filters with filter chips and sort (minor; docs/changes/171-search-filters.md)
- #172 Trash with restore instead of immediate delete (minor; docs/changes/172-trash.md)
- #173 Unsaved changes guard and type-to-confirm (minor; docs/changes/173-risky-actions.md)
- #186 Radio group, radio card, slider and range slider (minor; docs/changes/186-radio-group-slider.md)
- #226 No screenshots of docs pages in the showcase tests (none; docs/changes/226-docs-baselines.md)
- #239 Release v1.4.0: CHANGELOG (none; docs/changes/239-release-1-4-0.md)
- #241 Restore the strict showcase screenshot check on main (none; docs/changes/241-strict-showcase.md)
- #247 Fix the DateStepper overflow at 320px (patch; docs/changes/247-date-stepper-320.md)

## 1.3.0

The kit gets a full set of charts, a data table and mobile navigation bars. App changes: none needed (minor). v1.2.2 was never tagged, so this release also carries its fixes: the `AppShell` top bar fits a 320px phone (#178) and a button that is disabled while it is busy gives focus back when the action ends (#182).

New components:

- `LineChart`, `AreaChart`, `BarChart` and `StackedBarChart`: several series with a legend, a fixed or non-zero axis (`min`, `max`), gaps, a range `band`, status colours with notes, a pointer tooltip and an optional visible table (`showTable`). `data` and `valueLabel` still work. The value above each bar is gone from `BarChart`; the tooltip and the table carry the values (#155).
- `DataTable` and `Pagination`: header sort buttons with `aria-sort`, a filter box, a Columns list, paging and an optional card layout on phones (#148).
- `BottomTabBar`, `NavigationRail` and `SafeArea`, a `MoreIcon`, and an opt-in `AppShell` prop `navigation="adaptive"`: tab bar under 768px, rail from 768px, sidebar from 1280px. The default `AppShell` is unchanged (#131).

Changes:

- #128 Map every UI Pattern Atlas pattern to the kit (none; docs/changes/128-atlas-map.md)
- #131 Bottom tab bar, navigation rail and safe area (minor; docs/changes/131-nav-bars.md)
- #148 Data table with sorting, filtering, column visibility and pagination (minor; docs/changes/148-data-table.md)
- #155 Line, area, bar and stacked bar charts (minor; docs/changes/155-charts.md)
- #191 Release v1.3.0: CHANGELOG (none; docs/changes/191-release-1-3-0.md)

## 1.2.2

The `AppShell` top bar fits a 320px phone. App changes: none needed (patch). Below 360px the items of the top bar sit 4px apart and the logo link may shrink to its icon, so a page no longer scrolls sideways at 320px. A button that is disabled while it is busy gives focus back when the action ends, so keyboard users do not lose their place (#182).

Changes:

- #175 Commit the sync snapshot to the project-standards pin PR (none; docs/changes/175-pin-pr-snapshot.md)
- #178 AppShell top bar fits 320px (patch; docs/changes/178-appshell-320px.md)
- #180 Release v1.2.2: CHANGELOG section (none; docs/changes/180-release-1-2-2.md)
- #182 Give focus back after a busy action when the button is disabled while busy (patch; docs/changes/182-busy-focus.md)
- #184 Add the busy-button focus fix to the 1.2.2 CHANGELOG (none; docs/changes/184-changelog-busy-focus.md)

## 1.2.1

Kit spacing follows the 4px steps of the UI spec. App changes: none needed (patch). Apps receive the components with every half-step padding, margin and gap rounded up to the next 4px step: `ListToolbar`, `MonthCalendar`, `Heatmap`, `StatCard`, `Badge` (about 30px tall, was 26px), `Button` `sm`, the card, drawer and sheet headers, menu, select and combobox rows, and the `Textarea` counter. `Markdown` inline code drops its 2px vertical padding.

Changes:

- #108 Use 4px spacing steps in every kit component (patch; docs/changes/108-four-px-spacing.md)
- #114 Release v1.2.1: CHANGELOG section (none; docs/changes/114-release-1-2-1.md)

## 1.2.0

A menu item in `AppShell` can be the current page on several paths, and the kit has the Level menu components. App changes: none needed (minor). Apps receive `NavItem.activePaths`, an optional list of extra paths (and everything below them) on which the item is marked as the current page; items without it behave as before. The first user is one "Profile" menu item that covers five areas with their own addresses. Apps also receive `src/components/goal-level/` (`LevelLadder`, `LevelCard`, `LevelResultEntry`, `RevisionHistory`, `SubGoalList`, `LevelStatusBadge`) for the Level menu of project-standards ADR-0032; no app uses them until its Level menu is built (project-standards#1257).

Changes:

- #104 Let a menu item be current on several paths (minor; docs/changes/104-navitem-active-paths.md)
- #106 Release v1.2.0: CHANGELOG section (none; docs/changes/106-release-1-2-0.md)
- #109 Add the Level menu components (minor; docs/changes/109-goal-level-components.md)
- #111 Read list-style Release lines and list #109 in the 1.2.0 notes (none; docs/changes/111-release-line-list-item.md)

## 1.1.0

The top bar shows the app's icon instead of its name, and the kit follows the new UI spec. App changes: none needed (minor). Apps receive the icon in the top bar (the registry `icon` value, rendered into `lib/apps.ts` since project-standards#1213), the spec alignment (40px controls, 44px press areas, 16px page padding, new `destructive-foreground`, `overlay`, `text-stat` and `text-title` tokens), the top bar search text, and new helpers: `formatCurrency`, month helpers, a `DescriptionList`, and hooks for returning focus, copying text and filter state in the URL. This section covers main since v1.0.1; v1.0.2 was cut from `release/1.0.x`, so its #91 is already in the section below.

Changes:

- #57 Show the app icon instead of the app name in the top bar (minor; docs/changes/57-app-icon.md)
- #59 Menu order and screen text rules (patch; docs/changes/59-menu-order-screen-text.md)
- #67 Find UI pieces used in two or more places in the apps (patch; docs/changes/67-component-survey.md)
- #68 One spec for every UI element (patch; docs/changes/68-ui-spec.md)
- #69 Align the shared components with the UI spec (patch; docs/changes/69-align-kit-with-spec.md)
- #70 Unify icons: one icon per meaning and one size scale (minor; docs/changes/70-icons.md)
- #74 Add a currency formatter to the format helpers (patch; docs/changes/74-format-currency.md)
- #75 Add a DescriptionList for label and value grids (patch; docs/changes/75-description-list.md)
- #76 Add a hook that returns focus after a dialog closes (patch; docs/changes/76-return-focus-hook.md)
- #77 Add a copy-to-clipboard hook with a notice (patch; docs/changes/77-copy-text-hook.md)
- #78 Add a hook for filter state in the URL (patch; docs/changes/78-url-param-hook.md)
- #80 Share the retry key helper (patch; docs/changes/80-retry-keys.md)
- #81 Add month helpers to the period helpers (patch; docs/changes/81-month-helpers.md)
- #94 Add the shared pieces from #74 to #81 to the UI components doc (patch; docs/changes/94-ui-components-shared-pieces.md)
- #95 Name the top bar search "Search this app" in the docs (patch; docs/changes/95-top-bar-search-text.md)
- #99 Align AppShell with the UI spec (patch; docs/changes/99-appshell-spec.md)
- #102 Release v1.1.0: CHANGELOG section (none; docs/changes/102-release-1-1-0.md)

## 1.0.2

Fixes the v1.0.1 pin: the top bar search that 1.0.1 added (#58, missing from the 1.0.1 notes) was named "Search", the same name as the apps' own search buttons and fields, and two apps' tests found two elements. App changes: none needed (patch). Apps receive the top bar button and the search input named "Search this app". Cut from `release/1.0.x` (v1.0.1 plus #91); main's newer changes come in the next release.

Changes:

- #91 Give the top bar search a name that does not collide with app search buttons (patch; docs/changes/91-search-name.md)

## 1.0.1

Fixes the first sync: the v1.0.0 sync PR failed the apps' `prettier --check`. App changes: none needed (patch). Apps receive the same files with the Tailwind class order of the apps' Prettier plugin, and the fixed dark dropdown lists.

Changes:

- #1219 Format the kit like the apps, with prettier-plugin-tailwindcss (patch; docs/changes/1219-format-like-apps.md)
- #60 Fix white text on white dropdown lists in dark mode (patch; docs/changes/60-dark-dropdown-lists.md)
- #1173 release.yml: read the @sirloinbh packages (none; docs/changes/1173-release-packages-read.md)

## 1.0.0

The first release. Pinned in project-standards, it replaces the UI kit copy that project-standards delivered itself: the sync then delivers `delivery/ui/` of this tag. `sign-in.tsx` and the service worker files still come from project-standards.

App changes: none needed (no major change). Apps receive the new components, `components/ui/keyboard-inset.ts`, and edits to `dialog.tsx`, `page-header.tsx` and `segmented-control.tsx`.

Changes:

- #10 Add BusyButton and the useBusy hook (patch; docs/changes/10-busy-button.md)
- #11 Add the Disclosure component (patch; docs/changes/11-disclosure.md)
- #1162 Scaffold the design-system repository (patch; docs/changes/1162-scaffold.md)
- #1165 Move the design tokens package and its build to design-system (patch; docs/changes/1165-tokens-package.md)
- #1166 Move the shared UI kit (templates/ui) to design-system (patch; docs/changes/1166-ui-kit.md)
- #1167 Move the design-system docs and UI ADRs here (patch; docs/changes/1167-design-docs.md)
- #1168 Add the UX audit skill to the delivery folder (patch; docs/changes/1168-ux-audit-skill.md)
- #1169 The screen checks live here (minor; docs/changes/1169-screen-checks.md)
- #1172 Design guidelines (patch; docs/changes/1172-guidelines.md)
- #1173 Release flow: a design-system merge reaches all apps (none; docs/changes/1173-release-flow.md)
- #1175 Add PeriodNav and the period helpers (patch; docs/changes/1175-period-nav.md)
- #1176 Add BarChart, LineChart and ChartBoundary (patch; docs/changes/1176-charts.md)
- #1180 Scaffold the Storybook showcase (patch; docs/changes/1180-storybook-scaffold.md)
- #1181 Showcase foundation pages (patch; docs/changes/1181-foundations.md)
- #1182 Showcase component pages (patch; docs/changes/1182-component-stories.md)
- #1183 Showcase layout and pattern pages (patch; docs/changes/1183-layout-patterns.md)
- #1184 Showcase tools (patch; docs/changes/1184-showcase-tools.md)
- #1185 Showcase search and guidelines pages (patch; docs/changes/1185-search-guidelines.md)
- #1186 Showcase tests: visual screenshots and accessibility checks (patch; docs/changes/1186-showcase-tests.md)
- #12 Add ToggleChips, List and ListItem (patch; docs/changes/12-toggle-chips-list.md)
- #1209 Build delivery/ui/frontend from the kit (none; docs/changes/1209-delivery-build.md)
- #1210 Release v1.0.0: CHANGELOG section (none; docs/changes/1210-release-1-0-0.md)
- #13 Add PageHeader backTo, ExternalLink and NavTabs (patch; docs/changes/13-header-link-tabs.md)
- #14 Add the ScoreField rating component (patch; docs/changes/14-score-field.md)
- #15 Add FileField, downloadBlob and BackupSection (patch; docs/changes/15-file-backup.md)
- #16 Add ResponsiveModal and ConfirmDelete (patch; docs/changes/16-modal-confirm-delete.md)
- #17 Add the ListToolbar component (patch; docs/changes/17-list-toolbar.md)
- #18 Add MonthCalendar and Heatmap (patch; docs/changes/18-month-calendar.md)
- #19 Add the Markdown component (patch; docs/changes/19-markdown.md)
- #20 Add the shared format helpers (patch; docs/changes/20-format-helpers.md)
- #32 SegmentedControl inactive segments contrast (patch; docs/changes/32-segmented-contrast.md)
- #60 Fix white text on white NativeSelect lists in dark mode (patch; docs/changes/60-dark-dropdown-lists.md)
- #7 Add the ProgressBar component (patch; docs/changes/7-progress-bar.md)
- #8 Add the Table component family (patch; docs/changes/8-table.md)
- #9 Add LoadingRegion, LoadFailed and RetryButton (patch; docs/changes/9-load-state.md)
