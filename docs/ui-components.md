# Shared UI components

These are the shadcn/ui base components all 8 apps use in the same form (#123, [ADR-0001](adr/0001-shadcn-ui-icons-emoji.md)). The source is `src/components/` in this repository. A release delivers it through the project-standards sync as centrally managed files to each app's `frontend/src/components/ui/`. Screen rules follow the [design system](design-system.md).

## List

<!-- Not padded: the padding to the longest cell was half of this file (#369). `scripts/test/ui-components-list.test.mjs` checks that every file is listed once. -->

<!-- prettier-ignore-start -->

| File | Exports | Note |
| --- | --- | --- |
| `button.tsx` | `Button`, `buttonVariants` | `variant`: default, secondary, outline, ghost, destructive, link. `size`: default, sm, lg, icon. Use `asChild` to make a link look like a button |
| `icon-button.tsx` | `IconButton` | A button that shows only an icon. One `label` is both its accessible name and its tooltip |
| `input.tsx` | `Input` | Error border when `aria-invalid` |
| `input-styles.ts` | `fieldClasses` | The class list Input, Textarea and NativeSelect share. Use it instead of copying the classes (#688) |
| `textarea.tsx` | `Textarea` | Multi-line field in the Input look. `limit` adds a counter linked by `aria-describedby`; over the limit it says "N over the limit" in words and sets `aria-invalid`. Soft limit: typing is not blocked (#688) |
| `native-select.tsx` | `NativeSelect` | The browser's `<select>` in the Input look, with `<option>` children. For a short list on a form; use `Select` for a styled list (#688) |
| `label.tsx` | `Label` | Connect it to the input with `htmlFor` |
| `checkbox.tsx` | `Checkbox` | The box is 16px, and on touch devices there is an invisible 44px press area |
| `combobox.tsx`, `combobox-filter.ts` | `Combobox`; `ComboboxGroup`, `filterComboboxGroups`, `maxComboboxOptions`, `looseText` | Text field with suggestions (WAI-ARIA APG combobox, #437). Free text is allowed. `options` is a list of strings, or titled groups (for example "Recently used"). ↓/↑ move, Enter picks without submitting the form, Esc closes, Tab leaves with the typed text. Filtering ignores spaces and letter case, and shows at most 8 (`maxOptions`). `emptyMessage` is announced when nothing matches. `listLabel` names the list and must not contain the field's label. Options are 44px tall on touch screens. `renderOption(option, { query, active })` draws an option (for example with `SearchTermHighlight`); its accessible name stays the plain text. No package |
| `select.tsx` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator` | Can be opened and chosen with the keyboard |
| `radio-group.tsx` | `RadioGroup`, `RadioGroupItem`, `RadioOption`, `RadioCard` | One choice out of 2 to 5 that people compare; `RadioCard` shows a choice as a card with a short description. For more options use `NativeSelect` or `Select`. The circle is 16px with a 44px press area (#186) |
| `slider.tsx` | `Slider` (one value, or two for a range) | A value or a range on a scale, when an approximate value is fine. When the exact number matters use `NumberInput` or `MaskedInput`. The value stands as text beside the label (#186) |
| `switch.tsx` | `Switch` | A setting that applies at once. Use `Checkbox` for a value saved with a form. 44px tap area on touch screens (#689) |
| `segmented-control.tsx` | `SegmentedControl`, `SegmentOption` | One choice out of a few (period tabs). Exactly one stays selected; a click on the current one only calls `onReselect` (#689) |
| `number-input.tsx`, `number-step.ts` | `NumberInput`, `NumberValueInput`; `stepValue`, `optionalNumber` | A number field with − and + buttons. The value stays text so typing "12." is not rewritten; `NumberValueInput` keeps a stored number, and with `allowEmpty` an emptied field stays `undefined` instead of 0 (#972). `optionalNumber` reads typed text for a form: empty is `null`, text that is not a plain decimal is `NaN` for the schema to report. The limit uses `aria-disabled`, so focus stays on the button (#689) |
| `date-field.tsx`, `date-fields.ts` | `DateField`, `TimeField`; date helpers (`parseDate`, `addDays`, `monthWeeks`, `seoulToday`, ...) | An English date and time field (#1138). The browser's own date and time inputs write their parts and calendar in the browser's language, and `lang` does not change that, so use these instead. A text field (`YYYY-MM-DD` or `HH:MM`: type, paste or clear) plus a popover: a month calendar (Sunday-first, arrow keys, PageUp/PageDown, Today, Clear unless `required`) or hour and minute lists. The value is a string; it may be partly typed or empty, so the form and the server still validate it. `min` and `max` limit what the calendar picks. Give the field its name with `label` (it becomes `aria-label`) or `id` and a `<label htmlFor>`; do not wrap it in a `<label>`, because the calendar button would join the field's name. No new package: the popover is `radix-ui`'s |
| `date-range-field.tsx`, `date-range.ts` | `DateRangeField`; `quickRange`, `monthBounds`, `rangeFits`, `rangeProblem`, `parseMonth`, `formatMonth` | A start and an end date, each a `DateField`, with quick chips. An end before the start is named in words and marks the end field (#142) |
| `quick-date-chips.tsx` | `QuickDateChips` | Chips that fill a date or a range in one tap: Today, Yesterday, Last 7 days, This month, Last month. A chip that does not fit `min` and `max` is disabled (#142) |
| `month-field.tsx` | `MonthField` | A month as `YYYY-MM`: a text field plus a popover with the twelve months. `min` and `max` are months (#142) |
| `date-stepper.tsx` | `DateStepper`, `RangeSummary` | The anchor date of a period with optional previous and next buttons, and the period's first and last day (#689) |
| `stat-card.tsx` | `StatCard` | One summary number in a row of cards: label, value with unit, note, icon (#689) |
| `page-header.tsx` | `PageHeader` | The top of a page: optional eyebrow, h1, optional description and actions. `headingRef` lets the page focus the h1; `id` defaults to `page-title` (#689) |
| `alert-banner.tsx` | `AlertBanner` | A failure or warning that needs attention, with an optional `action`. `role="alert"`. For a progress or success line use `Notice` (#689) |
| `field.tsx`, `field-props.ts` | `FieldError`; `fieldErrorId`, `invalidProps` | The message under a control, linked to it with `aria-invalid` and `aria-describedby` through `invalidProps(name, message)` (#689) |
| `card.tsx` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter` | `CardTitle` is `h3` by default; match the level with `asHeading` |
| `badge.tsx` | `Badge`, `badgeVariants` | `variant`: default, secondary, success, warning, destructive, outline |
| `sonner.tsx` | `Toaster`, `toast` | Place `<Toaster />` once at the app root. The theme follows the `light` or `dark` class on `<html>`, or the system setting if there is none |
| `skeleton.tsx` | `Skeleton`, `SkeletonText`, `SkeletonCard`, `SkeletonList` | Hidden from screen readers. Put `aria-busy` and a name on the loading area |
| `spinner.tsx` | `Spinner`, `spinnerVariants` | `size`: sm (16px), md (24px), lg (32px). `role="status"`, default name "Loading" |
| `empty-state.tsx` | `EmptyState` | Icon, title, description, next action (button). The title level is `headingLevel` |
| `dialog.tsx` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose` | Modal. [Shared layout](layout.md) |
| `keyboard-inset.ts` | `useKeyboardInset` | How many pixels the on-screen keyboard covers, so a dialog at the bottom edge moves above it. `Dialog` uses it |
| `confirm-dialog.tsx` | `ConfirmDialog` | Asks before an irreversible action such as delete (#311). Use it instead of the browser `confirm()`. Open it with `trigger` (the opening button) or `open` and `onOpenChange`. If opened without a `trigger`, there is nowhere for focus to return after closing, so specify it with `returnFocusRef` (#356). If `onConfirm` returns a Promise, the buttons are blocked until it finishes; on success it closes, and on failure it stays open. The default labels are "Delete" and "Cancel", and when `destructive` (default `true`), the confirm button has the destructive look |
| `notice.tsx` | `Notice` | In-screen notification (#311). `role="status"` when `notice.kind` is `status`, `role="alert"` when `error`. Its live regions stay in the page, empty until there is a message, so the first message is announced (#684). For passing notifications not tied to one place, use `toast` |
| `sheet.tsx` | `Sheet`, `SheetTrigger`, `SheetContent` (`side`), `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `SheetClose` | Edge panel |
| `drawer.tsx` | `Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerFooter`, `DrawerTitle`, `DrawerDescription`, `DrawerClose` | Bottom panel (vaul). Focus moves inside when opened |
| `dropdown-menu.tsx` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuGroup` | Button menu |
| `context-menu.tsx` | `ContextMenu`, `ContextMenuContent`, `ContextMenuGroup`, `ContextMenuItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuTrigger` | A menu on right click, long press or Shift+F10. A shortcut to actions that are also in the row itself |
| `popover.tsx` | `Popover`, `PopoverTrigger`, `PopoverAnchor`, `PopoverContent`, `PopoverClose` | A panel from a button with content the person can use: a short form, a filter. For a decision use a dialog |
| `hover-card.tsx` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` | A preview on hover or keyboard focus, without controls. It does not open on touch, so the same facts must be one tap away |
| `tooltip.tsx` | `Tooltip`, `TooltipProvider` | A short name or hint on hover and keyboard focus, never on touch, so it is never the only place a fact lives |
| `overlay-styles.ts` | `popupClass`, `popupMotionClass`, `tooltipClass`, `menuClass`, `menuItemClass`, `menuLabelClass`, `menuSeparatorClass` | The look the small overlays share: border, shadow, layer and motion (#136) |
| `../lib/utils.ts` | `cn` | Merges class names (shadcn/ui convention) |
| `masked-input.tsx`, `input-mask.ts` | `MaskedInput`; `toRaw`, `toDisplay`, `rawNumber`, `significantBefore`, `caretFor` | A number field that shows thousands separators and a unit while you type. The value stays plain text (`12500`). To step the value with buttons use `NumberInput` (#143) |

<!-- prettier-ignore-end -->

Why this is distributed by sync and not by a shadcn registry: [ADR-0004](adr/0004-shared-ui-stays-on-sync.md).

A `*.test.tsx` (Vitest, Testing Library) for each component is synced along with it and runs in the app's `npm test`.

## Pick a value instead of typing it

User requirement (2026-11-26, #1130): wherever the possible values are known, let the person pick one. Typing is slow on a phone and invites typos. Choose the control by the shape of the values:

| The values are                                                     | Use                                                                                                                                         | Example                               |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 2 to 5 fixed options, all visible at once                          | `SegmentedControl`                                                                                                                          | Unit (kg / lb), period (week / month) |
| 6 to about 15 fixed options                                        | `NativeSelect` (short form list) or `Select` (styled list)                                                                                  | Category, weekday, status             |
| A known list that grows, where the person may also add a new value | `Combobox` (known list plus the typed new value)                                                                                            | Exercise name, tag, institution       |
| A date or time                                                     | `DateField` or `TimeField` (not the browser's date or time input, which shows the browser's language), or `DateStepper` for moving a period | Entry date, due date                  |
| A number in a small range                                          | `NumberInput` with − and + buttons, or a select when the range is 2 to 15 whole values                                                      | Sets, reps, rating 1 to 5             |
| Yes or no                                                          | `Checkbox` (saved with a form) or `Switch` (applies at once)                                                                                | Done, reminder on                     |

Free text stays only where the value is open: names, titles, notes and memos, and search. If a free-text field is filled with the same few values again and again, replace it with a `Combobox` that lists the recent values.

Do not turn a long or open list into a plain select: more than about 15 options, or a list the person cannot predict, goes into a `Combobox` so they can type to narrow it. The `std-ux-audit` skill has a row that lists free-text inputs whose values come from a known set.

## Loading screens

While loading, feature screens do not leave a blank screen or only text ("Loading…"); they use the shared components (#312).

| Situation                                            | What to use                                                                                                                                             |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Loading a list or table for the first time           | `SkeletonList` (row shape), or `SkeletonCard` for a card list. Put `aria-busy="true"` and a name (`aria-label`) on the loading area                     |
| A block of text                                      | `SkeletonText`                                                                                                                                          |
| Waiting for a save or delete after pressing a button | `Spinner size="sm"` inside the button, with the label in its own `<span>` (page translation, #339), and `disabled`. `ConfirmDialog` does this by itself |
| When the whole screen would have to be blocked       | Do not use it. Show the existing content as is and mark only the parts that change                                                                      |

- If loading fails, show the reason with `Notice` (`role="alert"`).

### Browser tab titles (#323)

Every page names its browser tab "<page> · <app name>" (for example "Entries · Study Log"), so tabs, history and screen readers say where you are. `AppShell` does it without code: the title is the label of the current menu item (the longest matching address, `activePaths` included), and just the app name where no item matches. A page with a better name calls `usePageTitle("Entry 12")` (`lib/use-page-title`); that title wins over the menu label whichever effect ran first, and the label comes back when the page unmounts. `PageHeader` sets it from its `title` too, so a page that uses `PageHeader` needs nothing more; pass `tabTitle={false}` when the h1 should not be the tab title. When no title is left (a page outside `AppShell` unmounts), the tab keeps the app name.

### Offline banner (#321)

Every app on `AppShell` shows a thin banner under the top bar while the device is offline: `OfflineIcon` and "You are offline". When the connection returns it says "Back online" for four seconds and goes. It follows `useOnline()` (`lib/use-online`), so an app needs no code. It is a polite status (`role="status"`), not an alert, because it comes and goes. The failure screens (#312) still appear when a request fails; the banner tells people before they press Save. `OfflineBanner` (`components/offline-banner`) can also be placed by hand where there is no `AppShell`.

### New version prompt (#322)

Every app on `AppShell` shows "A new version is ready" with "Reload" and "Later" under the top bar after a deploy, so an open tab does not run old code until a lazy page chunk is gone and the error screen (#312) appears. `useUpdateCheck({ intervalMs })` (`lib/use-update-check`) compares the build id of the running page with the one the server serves now. The build id is the list of module script addresses (`<script type="module" src>`): a Vite build puts a content hash in the entry script name, so it changes with every deploy and no app config is needed. The check runs every five minutes (`intervalMs`) and when the tab becomes visible, never while it is hidden, and a failed check (offline, server error) stays silent. It uses `fetch` directly, so the top bar spinner (#313) does not blink. "Later" hides the prompt for that version; the next deploy shows it again. A dev server always serves the same entry, so it never prompts. `AppErrorBoundary` already offers "Reload page", which also covers a lazy page that failed to load.

### A spinner for every request (#313)

Every app on `AppShell` shows a small spinner in the top bar, next to the app icon, while any request runs, with no code in the screen. `requestJson` and `requestForm` (`lib/api`) count each request until it settles (success, failure, abort or timeout), and `ActivityIndicator` (`load-state`) shows a `DelayedSpinner` while the count is above zero: nothing for a wait under 300 ms, then at least 500 ms, announced once as "Loading".

| Work                                                                | What to do                                                                                    |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| A request through `requestJson` or `requestForm`                    | Nothing: it is counted                                                                        |
| Polling, prefetching or another request the person did not ask for  | `requestJson(path, { background: true })`, so the spinner does not blink on its own           |
| Async work that is not a request (reading a file, a long local job) | `trackActivity(promise)` or `trackActivity(() => work())` from `lib/activity`                 |
| A direct `fetch` (a stream, a third-party API)                      | Wrap it: `trackActivity(fetch(url))`, or `beginActivity()` and call the returned end function |
| Your own indicator from the same count                              | `useActivity()` returns true while anything runs                                              |

The top bar spinner says "the app is working". The place of the wait still gets its own sign: a skeleton for a first load, `BusyButton` for the pressed button, and `DelayedSpinner` next to a block that refreshes.

### Delayed spinner and optimistic updates (#139)

Both live in `src/components/load-state/`. They follow the UI Pattern Atlas patterns [Delayed Spinner](https://uipatternatlas.com/) and Optimistic UI; the Atlas map ([docs/atlas-map.md](atlas-map.md)) keeps `skeleton` and `spinner` as they are and skips the top loading bar, because a skeleton and a spinner are enough.

| Situation                                                            | What to use                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A short wait that is usually fast (a refetch, a search as you type)  | `DelayedSpinner active={loading}`: nothing shows for the first 300 ms, then the spinner shows for at least 500 ms, and its space is reserved so the page does not jump. `useDelayed(active, { delayMs, minMs })` gives the same as a boolean |
| The first load of a screen                                           | A skeleton (`LoadingRegion`, `SkeletonList`), not a delayed spinner                                                                                                                                                                          |
| A switch, a check, a reorder or a delete whose result is almost sure | `useOptimistic(serverValue)`: `run(next, save)` shows `next` at once and returns `true` or `false`                                                                                                                                           |

`useOptimistic` rules: the screen goes back to the server value only when the newest `run` fails (an older failure arriving late does nothing), a new server value replaces the shown one, and `pending` is true while any save runs. On `false`, tell the person with a toast that offers a retry; do not fail silently. Do not use it for actions that cannot be undone (payments, sending a message) or that need the server's answer to show anything (a new row with a server id).

```tsx
const done = useOptimistic(entry.done);
<Switch
  checked={done.value}
  onCheckedChange={async (next) => {
    if (!(await done.run(next, () => saveEntry({ ...entry, done: next }))))
      toast.error('Could not save. Try again.');
  }}
/>;
```

## Failure screens (#141)

When a failure replaces the content, use a screen from `src/components/error-screens/`. They follow the UI Pattern Atlas patterns Error State, Offline State, 404 Page and Permission Denied, and each carries an icon, a title and one next step, no explanatory text. `AlertBanner` (already in the kit, Atlas `alert-banner`) stays the notice that sits next to content that still works, and `LoadFailed` the failed load inside one block.

| Situation                                            | What to use                                                                         | Announced                  | Next step                                      |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------- | ---------------------------------------------- |
| A load or action failed and there is nothing to show | `ErrorState title="Entries could not be loaded" onRetry={retry} pending={retrying}` | at once (`role="alert"`)   | Try again (keeps keyboard focus while it runs) |
| No connection                                        | `OfflineState onRetry={check}`                                                      | politely (`role="status"`) | Try again                                      |
| The address leads nowhere                            | `NotFoundPage homeHref="/"`, or `onGoHome` with a router                            | politely                   | Go to home                                     |
| Signed in but not allowed                            | `PermissionDenied onBack={back}`, or `action` for another way out                   | politely                   | Go back                                        |
| The session ended (401)                              | `SessionExpired`, or `signInHref` / `onSignIn`                                      | politely                   | Sign in again (default: reload)                |
| The server failed or did not answer (5xx, timeout)   | `ServerError onRetry={retry}`                                                       | at once                    | Try again                                      |

Say what failed in the `title` ("Entries could not be loaded", not "Error"). Leave `onRetry` out when trying again cannot help. A signed-out person goes to the sign-in screen, not to `PermissionDenied`. The icons are `ErrorIcon`, `OfflineIcon`, `NotFoundIcon`, `LockedIcon`, `SignInIcon` and `ServerErrorIcon` in `src/lib/icons.ts`.

**Pick the screen from the error (#312).** For a failed request, render `RequestErrorScreen error={error} title="Entries could not be loaded" onRetry={retry} homeHref="/"` instead of choosing by hand. `errorSituation(error)` (`error-situation.ts`) reads a `RequestError` from `lib/api`: an offline device is `OfflineState` (it retries by itself when the connection returns, through `useOnline()` in `lib/use-online.ts`), 404 `NotFoundPage`, 403 `PermissionDenied`, 401 `SessionExpired`, 5xx, timeout or an unreachable server `ServerError`, and anything else `ErrorState` with your title.

**Render crashes (#312).** `AppShell` wraps the page in `AppErrorBoundary` keyed by the path, so an exception while a page renders (or a lazy page that fails to load) shows "Something went wrong" with "Reload page" inside the app frame, and the menu still works; moving to another page clears it. An app without `AppShell` wraps its routes in `AppErrorBoundary resetKey={pathname}` itself. Pass `onError={(error, info) => ...}` to either one to report the error, for example to the server log; without it a crash reaches only the browser console (#382).

## Empty screens after an action (#140)

The first empty state of a list stays `EmptyState` ("No entries yet" with an add button). The three variants below are for a list that was empty because of something the person just did. They live in `src/components/empty-states/`, follow the UI Pattern Atlas patterns [No Results](https://uipatternatlas.com/), No Filter Results and Emptied State, and are announced politely (`role="status"`). The Atlas map ([docs/atlas-map.md](atlas-map.md)) skips `all-caught-up`, so there is no such component: use `EmptyState` with a plain title.

| Situation                                   | What to use                                                                                            | Next step it offers                                         |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| A search found nothing                      | `NoResults query={query} onClear={clear}`: "No results for “bench”" (words over 40 characters are cut) | Clear search                                                |
| Filters left nothing                        | `NoFilterResults subject="workouts" onReset={reset}`                                                   | Reset filters                                               |
| The person removed or cleared the last item | `EmptiedState subject="workouts" onUndo={undo}`: "All workouts removed"                                | Undo (leave `onUndo` out when the removal cannot be undone) |

They carry a title and one button, no explanatory text (screen text rule). Pick by cause: search words, then `NoResults`; filters, then `NoFilterResults`; both, then `NoResults` with the words and `onClear` clearing both. `headingLevel` follows the page, as in `EmptyState`.

## Form errors (#138)

Two pieces in `src/components/form-errors/`, on top of `FieldError` and `invalidProps`. They follow the UI Pattern Atlas patterns Inline Validation and Error Summary. The Atlas map ([docs/atlas-map.md](atlas-map.md)) skips Shake on Error: the message is the signal, not the motion.

| Situation                                                  | What to use                                                                                                                                                                                                                                  |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A field should say what is wrong once the person leaves it | `useInlineValidation({ name, value, validate })`: the message shows after the first blur, then follows the value and clears when it is fixed. Spread `fieldProps` onto the control and render `<FieldError name={name}>{error}</FieldError>` |
| The form was submitted with errors                         | `ErrorSummary errors={[{ name, label, message }]} focusKey={attempts}`: a heading and one link per error. It takes focus, so a screen reader reads it, and each link moves focus to its field                                                |

`validate` returns the message or `undefined`. On submit call `check()` of each field: it shows the message and returns whether the value is valid, so the same message appears inline and in the summary. Pass the number of submit attempts as `focusKey`, so a second failed submit takes focus again. `reset()` forgets that the field was visited, for a saved or cleared form.

Rules: do not validate while the person is typing the first time (that flags "Enter a name" on the first letter); say what to do ("Enter a number above zero"), not what is wrong ("Invalid"); the summary only lists, so every line must also be visible at its field. Fields that are marked with `invalidProps` are found by the summary links through `aria-describedby`, so no extra ids are needed.

## Search

`AppShell` has a "Search this app" button in the top bar (#58). It opens `SearchDialog` (built on `Dialog`), also with `Ctrl+K` / `Cmd+K` and `/`. Pass `pages` (`{ title, path, keywords? }`) for pages outside the menu and `searchContent(query, signal)` for the app's own content (`SearchResult`: `title`, `href`, `kind`, `snippet?`). Menus are always searched. Content search is debounced, aborts the previous request and uses `LoadingRegion` and `LoadFailed`. Keyboard and screen reader behavior: the input is a combobox named "Search this app" over a listbox, the arrows move, `Enter` opens, `Esc` closes, and the result count is announced. A result `href` with another scheme than http or https is ignored. On a page with unsaved changes pass `guardNavigation={guard}` with the `guard` from `useUnsavedChanges` (#404): a chosen result then calls it with the navigation instead of opening at once, after the search has closed and focus is back where it was opened. Details: [layout.md](layout.md).

Two optional props turn on more (#1486): `searchHighlight` marks the query words in each result with `<mark>`, and `searchRecentKey="<app>:search"` keeps the searches whose result was opened and lists them while the box is empty (Remove and Clear all). Both are off by default.

## Shared helpers

<!-- prettier-ignore-start -->

| File | Exports | Note |
| --- | --- | --- |
| `frontend/src/lib/api.ts` | `requestJson`, `requestForm`, `RequestError`, `onUnauthorized`, `reportUnauthorized` | App API requests (#310). On success, the JSON body, or `undefined` for `204`; a 2xx answer that is not JSON rejects with kind `body` (#682). On failure, a `RequestError` carrying the server's `error` message and `status` (a connection failure is "Cannot reach the server", with no `status`). `error.kind` tells the failure apart: `network`, `timeout` (default 30 s, `timeoutMs`, `0` turns it off), `abort` (the caller's `signal`), `http` and `body`. `error.fields` holds the per-field messages of a validation `400` (`{ path, message }`, empty otherwise, #674), so a form places each message by its path. `requestForm(path, formData)` sends a multipart upload; its default limit is 10 minutes instead of 30 s, because the limit covers sending the file (#380). Pass `timeoutMs` for another one. `onUnauthorized(handler)` registers the one function called on any `401` from these two and the AI clients (the sign-in gate uses it, see below). Code that calls `fetch` directly reports its own: `if (response.status === 401) reportUnauthorized()` (#387). The server-side counterpart is `backend/src/standard/http.ts` (#309) |
| `frontend/src/lib/query.ts` | `createQueryClient`, `apiKey`, `useApiQuery`, `useApiMutation`, `shouldRetry` | The data-loading layer on `@tanstack/react-query` (ADR-0027, #788). Synced to apps with `features.query` on (all 8). `createQueryClient()` once in `app.tsx`: data is fresh for 30 s, a failed load is retried once and only for network, timeout and 5xx failures, a focused window refetches stale data, and writes are never retried. `useApiQuery<T>(apiKey('/api/goals'), '/api/goals')` loads and passes the abort signal to `requestJson`. `useApiMutation(request, { invalidate: [apiKey('/api/goals')] })` writes; after success it cancels the reads still running under each `invalidate` key (#1008, so none can answer with data from before the write), refetches them, and stays pending until they end. `apiKey('/api/goals', 7)` is `['/api/goals', 7]`, and invalidating the shorter key refreshes every key that starts with it. The scaffold keeps a plain `new QueryClient()` (a template cannot be conditional) |
| `frontend/src/session-watch.ts`, `frontend/src/sign-in.tsx` | `createUnauthorizedHandler`, `SignInGate`, `AccountActions` | A session that ends during use sends the visitor to sign-in once (#596, #669). If sign-in says "signed in" and the API still answers `401`, a second redirect within 60 s is refused and the gate shows "Signing in did not finish" with a retry button, instead of two pages redirecting each other forever |
| `frontend/src/lib/use-notice.ts` | `useNotice`, `errorText`, `NoticeValue` | `const { notice, status, error, clear } = useNotice()`. `error(e)` extracts the message from the thrown value (the server's text for a `RequestError`). On screen, use `<Notice notice={notice} />` |
| `frontend/src/health.ts` | `Health`, `healthText`, `useHealth` | Server status display text. `useHealth()` checks `GET /api/health` on mount, again every 10 s while it fails and when the browser comes back online, and aborts on unmount (it stays on its own effect, not the query layer: ADR-0027). 7 apps were using the same file. workout-memo does not use it, so it was left out with `allowedDifferences` |
| `frontend/src/lib/format.ts` | `formatCurrency` | `formatCurrency(value, currency = 'KRW')` gives `₩2,500` or `$12.50`. The currency sets the decimals (won has none). A value that is not a finite number gives an empty string. Pass a valid ISO 4217 code: an unknown code throws, as `Intl.NumberFormat` does. Replaces `formatWon`, `wonText` and `formatKrw` (#74) |
| `frontend/src/components/description-list/description-list.tsx` | `DescriptionList`, `DescriptionItem` | A native `dl` for label and value grids. `columns` 1, 2 or 3 (default 2) is the count from the `sm` width up; a phone always gets one column. `DescriptionItem` takes `label` and the value as children. Boxed totals are `StatCard`, not this (#75) |
| `frontend/src/components/list/grouped-list.tsx`, `frontend/src/components/list/timeline.tsx` | `GroupedList`, `GroupedListGroup`, `Timeline`, `TimelineItem` | Records by day or category: `GroupedListGroup label count level` is a named section with a sticky heading (h3 by default) over a `List` of `ListItem` rows. `Timeline` is an `ol` of `TimelineItem title time dateTime tone status`: the time is a `<time>`, the dot is decoration, and `status` is read before the title so colour is not the only signal. Atlas: `grouped-list`, `timeline`, `activity-feed` (#150) |
| `frontend/src/lib/use-return-focus.ts` | `useReturnFocus` | `const { remember, returnFocus, onCloseAutoFocus } = useReturnFocus(fallbackRef)`. Focus goes back to the element that opened a dialog, or to the fallback (the add button, or a heading with `tabIndex={-1}`) when the opener is gone after a redraw. `remember` accepts a click event; pass `onCloseAutoFocus` to the dialog content (#76) |
| `frontend/src/lib/use-copy-text.ts` | `useCopyText` | `const { copy, notice, clear } = useCopyText(defaults?)`. `copy(text, messages?)` resolves to true or false and sets a `NoticeValue` (status "Copied", or an error that says to copy by hand). It handles a missing clipboard and a refused permission. Show the notice with `<Notice notice={notice} />` (#77) |
| `frontend/src/lib/use-url-param.ts` | `useUrlParam` | `const [value, setValue] = useUrlParam(key, fallback = '', { replace, resetKeys })` keeps filter state in `?key=`. Setting the fallback or an empty string removes the parameter; other parameters stay; `resetKeys` removes listed parameters (for example `page`) when the value changes; `replace` swaps the history entry for a field the person types into. Dates use `readDateParam` and `writeDateParam` (they validate the date) (#78) |
| `frontend/src/lib/retry-keys.ts` | `newIdempotencyKey`, `createRetryKeys` | `newIdempotencyKey()` is a v4 UUID that also works on a page that is not secure (plain http on a phone). `createRetryKeys()` gives `keyFor(request)`, which returns the same key for the same request until `answered(request)` is called, so a retry after a timeout is not saved twice (#80). Requests that overlap keep their own keys; `answered()` without a request forgets all of them, so pass the request when more than one can run (#365) |
| `frontend/src/components/period-nav/periods.ts` | `shiftMonth`, `isMonth`, `monthLabel` | Month helpers on `YYYY-MM` strings. `shiftMonth(month, delta)` always returns a string and stops at 0001-01 and 9999-12, so callers need no null check. `isMonth(value)` checks the format. `monthLabel(month, style)` is "October 2026" for `long` and "Oct" for `short` (#81) |
| `frontend/src/components/goal-level/*.tsx` | `LevelLadder`, `LevelCard`, `LevelResultEntry`, `RevisionHistory`, `SubGoalList`, `LevelStatusBadge`; helpers in `level-format.ts`: `levelName`, `levelPeriod`, `statusText`, `daysLeftText` | The Level menu (project-standards ADR-0032, #109). The app computes targets, rates and statuses with `@sirloinbh/goal-levels` and passes formatted values in. `LevelLadder` is an ordered list of Lv0 to Lv11 with `aria-current="step"` on the current level and an `lv<n>` id per level for cross-app links. `LevelCard` shows the target, a bar capped at 100 % with the real rate in words, days left to the exclusive end, and linked goals. `LevelResultEntry` records a value and its date with a status preview. `RevisionHistory` shows old and new values with an optional re-plan button. `SubGoalList` groups sub-goals by 12-week plan and review week |

<!-- prettier-ignore-end -->

- Screen code does not call `fetch` directly. A screen loads with `useApiQuery` and saves with `useApiMutation` (both on `requestJson`); it calls `requestJson` itself only for a one-off call that should not go through the query cache. Do not write a `useEffect` loading loop. To handle cases differently by status, such as when a deleted item is already gone (`404`), branch with `error instanceof RequestError && error.status === 404`.
- Move study-log and plan-routine's `frontend/src/api.ts` and workout-memo's per-screen `fetch` to `lib/api.ts` in the app repo (see the per-app guidance in the change log below).

## Turning it on for an app

Components are synced only to apps whose `features.ui` is `true` in the registry, because adding them to an app without the dependencies would break the build. With the design system rollout (#126), all 8 apps are `true`. For a new app or an app that has the feature off, turn it on in this order.

1. **[User approval]** Install dependencies: `radix-ui@1.7.0 sonner@2.0.8 vaul@1.1.2 tw-animate-css@1.4.0` (all pinned versions from the table in the [dependency policy](https://github.com/sirloinbh/project-standards/blob/main/docs/dependency-policy.md), `--ignore-scripts`). `clsx`, `tailwind-merge`, `class-variance-authority`, and `lucide-react` must also be present.
2. Add `@import 'tw-animate-css';` to `frontend/src/index.css` ([design tokens README](../packages/design-tokens/README.md)).
3. For any of the app's existing `components/ui/` files whose names collide, replace them with the shared components or move them to another folder. Sync overwrites the same path.
4. Open a PR in the center that changes the app's `features.ui` to `true` in `registry/projects.json`. The components come in with the next sync PR.

A new project is registered with `features.ui: true` from the start. The scaffold's `package.json` includes the dependencies above.

## Small overlays

Atlas patterns: [popover](https://ui-pattern-atlas.pages.dev/patterns/popover), [tooltip](https://ui-pattern-atlas.pages.dev/patterns/tooltip), [hover-card](https://ui-pattern-atlas.pages.dev/patterns/hover-card), [dropdown-menu](https://ui-pattern-atlas.pages.dev/patterns/dropdown-menu) and [context-menu](https://ui-pattern-atlas.pages.dev/patterns/context-menu) (the map is [atlas-map.md](atlas-map.md)).

All five sit on Radix primitives and share one look and layer (`ui/overlay-styles.ts`: border, shadow, `--z-popover`, open and close motion), so they position, take focus and close the same way.

| Need                                                   | Component (`ui/`)              | Opens on                           | Notes                                                                                             |
| ------------------------------------------------------ | ------------------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------- |
| A panel the person can use: a short form, a filter     | `Popover`                      | Click or Enter                     | Keeps focus inside; Escape closes and returns focus. A decision goes in a dialog instead          |
| A list of actions from a button                        | `DropdownMenu`                 | Click, Enter or arrows             | Arrows move, Enter picks                                                                          |
| The same actions on a row or card                      | `ContextMenu`                  | Right click, long press, Shift+F10 | A shortcut only: the actions must also be in the row's `DropdownMenu` or buttons                  |
| A short name or hint for a control                     | `Tooltip` (no provider needed) | Pointer hover or keyboard focus    | Never on touch, so it is never the only place a fact lives; an icon button keeps its `aria-label` |
| A preview of a person or record when the pointer rests | `HoverCard`                    | Pointer hover or keyboard focus    | Pointer only; the same facts must be one tap away on the page; no controls inside                 |

- Pick by what is inside: plain text is a Tooltip, read-only detail is a HoverCard, something to use is a Popover, actions are a menu.
- `Tooltip` takes `content` and one child element: `<Tooltip content="Delete"><Button aria-label="Delete" ... /></Tooltip>`.
- `Tooltip` and `IconButton` need no `TooltipProvider` above them: `Tooltip` brings its own, so they work anywhere (page content, a dialog, a component used outside `AppShell`; #335). Mount `TooltipProvider` only to share one delay across many tooltips; `AppShell` does.
- `IconButton` is the icon-only button: `<IconButton label="Search this app"><SearchIcon aria-hidden /></IconButton>`. The one `label` is the `aria-label` and the tooltip, so they cannot differ. Use it instead of a bare `Button size="icon"` with a `title`. AppShell's top bar mounts the `TooltipProvider` and uses it for the menu and search buttons; elsewhere mount `TooltipProvider` once at the app root.
- The date and month pickers now take their panel look from the same file.

## Navigation bars

Atlas patterns: [bottom-tab-bar](https://ui-pattern-atlas.pages.dev/patterns/bottom-tab-bar), [navigation-rail](https://ui-pattern-atlas.pages.dev/patterns/navigation-rail), [sidebar-navigation](https://ui-pattern-atlas.pages.dev/patterns/sidebar-navigation) and [safe-area](https://ui-pattern-atlas.pages.dev/patterns/safe-area) (the map is [atlas-map.md](atlas-map.md)). One menu list (`NavItem[]`) feeds all three bars, so they always mark the same page as current.

| Screen width       | Component                    | Use it for                                                                                    |
| ------------------ | ---------------------------- | --------------------------------------------------------------------------------------------- |
| Under 768px        | `BottomTabBar` (`layout/`)   | 3 to 5 top-level places you switch between often. With more, it shows 4 and a "More" tab.     |
| 768px to 1280px    | `NavigationRail` (`layout/`) | The same places as icons with short labels in a narrow column.                                |
| 1280px and up      | The shell sidebar            | The full menu with labels.                                                                    |
| Any bar on an edge | `SafeArea` (`layout/`)       | Pads the named edges by the device inset (notch, home indicator); needs `viewport-fit=cover`. |

- Turn the set on with `<AppShell navigation="adaptive">`. The default (`sidebar`) keeps the sidebar from 768px and the menu sheet below it. In `adaptive` the header menu button is hidden; the "More" tab opens the same menu sheet. An app that mounts its own fixed bottom tab bar (3.5rem tall) uses `navigation="bottom-tabs"`: the shell keeps the sidebar from 768px, hides the header menu button below it and pads the content column by the bar's height plus the bottom inset, so a short page does not scroll. Both modes do this padding, and the footer drops its own bottom inset there.
- `BottomTabBar` items take a `count` with an optional `countLabel` (#460): `{ to: '/reviews', label: 'Reviews', count: 3, countLabel: 'due' }` shows a badge and reads "Reviews, 3 due". A count of 0 shows none.
- `more={{ onClick, always: true }}` shows the "More" button with 5 places or fewer, for a menu that holds pages without a tab; it takes one of the 5 tabs. It has the current look on the pages of `items` without a tab. Pass `active` when the app knows better: true while the sheet is open or shows the current page. The button announces a dialog, so open a sheet or dialog from it.
- Each bar is a navigation landmark named by `label`, its links carry `aria-current="page"`, and every item is at least 56px tall (touch targets, below).
- Use `NavTabs` for the sections of one page and `SegmentedControl` for a view switch; these bars are for the app's own top-level places.

## Details and edit panels

Atlas patterns: [bottom-sheet](https://ui-pattern-atlas.pages.dev/patterns/bottom-sheet), [drawer](https://ui-pattern-atlas.pages.dev/patterns/drawer) and [swipe-to-dismiss](https://ui-pattern-atlas.pages.dev/patterns/swipe-to-dismiss) (the map is [atlas-map.md](atlas-map.md)).

| Need                                | Component                           | Behaviour                                                                                                                |
| ----------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| A detail or edit view over the page | `AdaptivePanel` (`adaptive-panel/`) | Under 768px a bottom sheet (drag down by its handle to close, swipe to dismiss); from 768px a drawer from the right edge |
| A confirmation or short form        | `ResponsiveModal`                   | Centered dialog from 640px, bottom sheet or full screen below                                                            |
| A bottom sheet only, any width      | `Drawer` (`ui/drawer`)              | The draggable bottom panel the panel is built on                                                                         |
| A side panel only (menus)           | `Sheet` (`ui/sheet`)                | Slides from any edge                                                                                                     |

- `AdaptivePanel` takes `title` (names it), `description`, `children`, `footer`, `trigger`, `open` and `onOpenChange`. Both layouts close with Escape or the close button and keep focus inside. The layout is chosen when the panel opens and stays until it closes, so turning a phone sideways keeps a half-filled form (#362).
- Pick it for content people read or edit at length; pick `ResponsiveModal` for decisions.

## Toasts

Atlas patterns: [toast](https://ui-pattern-atlas.pages.dev/patterns/toast), [undo](https://ui-pattern-atlas.pages.dev/patterns/undo) and [progress-toast](https://ui-pattern-atlas.pages.dev/patterns/progress-toast) (the map is [atlas-map.md](atlas-map.md)). Mount `Toaster` (`ui/sonner`) once; these helpers (`toasts/toasts.ts`) wrap it.

| Moment                                    | Helper                                         | Behaviour                                                                                                                                                                               |
| ----------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A save or other quick success             | `toastSaved(message)`                          | A success toast that closes by itself                                                                                                                                                   |
| A delete or a change that can be reverted | `toastWithUndo({ message, onUndo, onExpire })` | "Undo" for 6 seconds; delete first, then show it, and restore in `onUndo` ([trash recipe](trash-recipe.md)). `onExpire` is for local cleanup only: it does not run when the page closes |
| A long job (export, import, sync)         | `toastProgress(message)`                       | One toast with a percentage; call `update(percent)`, then `done(message)` or `fail(message)`                                                                                            |
| An action failed                          | `toastError(error, { title, onRetry })`        | Stays 6 seconds; the reason from the error (the server's message) under the title, and "Try again"                                                                                      |
| A neutral notice                          | `toastInfo(message)`                           | Not a result of the person's action, for example "A new version is ready"                                                                                                               |

- A toast confirms what already happened. Use `AlertBanner` for something that must stay on screen and a dialog for a decision.
- Messages are short English sentences. The toaster is a named notification region, and the percentage is plain text, so screen readers hear it.
- Alt+T moves the keyboard to the toasts and stops their timer, also while a dialog or sheet is open (#446). Tab then reaches "Undo" or "Try again".

### Messages after a button action (#314)

Every button that changes something tells the person how it went. Run its action with `useAction()` (`toasts/use-action.ts`) instead of writing `try`, `catch` and toast calls by hand:

```tsx
const { busy, run } = useAction();
<BusyButton
  busy={busy}
  busyLabel="Saving"
  onClick={() =>
    void run((key) => createEntry(entry, { headers: { 'Idempotency-Key': key } }), {
      success: 'Entry saved',
      error: 'Could not save the entry',
      pending: 'Saving the entry',
    })
  }
>
  Save
</BusyButton>;
```

- One run at a time: a second press while it runs does nothing, and keyboard focus comes back afterwards (it is built on `useBusy`).
- `success` shows when the task works; it may be a function of the result ("Saved 3 entries"). Leave it out when the screen already shows the result clearly, such as a new row in the list.
- A failure always shows a toast: `error` as the title with the server's reason under it, or the reason alone, and "Try again" unless `retry: false`. `run` resolves with the result, or `undefined` after a failure, so the caller can close a dialog only on success.
- **An action that creates something must send the key.** After a timeout nobody knows whether the entry was saved, and "Try again" runs the task again. `run` gives the task a key that stays the same for that retry and is new for the next press; send it as the `Idempotency-Key` header. If the server does not read that header, set `retry: false` (#365).
- `pending` shows only when the task takes over a second, and the result replaces it, so a quick save shows one toast, not two.
- Wording: success in the past tense ("Entry saved", "Goal deleted"); failure as "Could not save the entry"; no "Error:" prefix and no exclamation marks.
- A failure inside a form field goes next to the field (`FieldError`), not into a toast; a failure that leaves nothing to show is a failure screen (`RequestErrorScreen`).

## KPI cards

Atlas patterns: [kpi-card](https://ui-pattern-atlas.pages.dev/patterns/kpi-card) and [sparkline](https://ui-pattern-atlas.pages.dev/patterns/sparkline) (the map is [atlas-map.md](atlas-map.md)).

| Need                            | Component                   | Use it for                                                                         |
| ------------------------------- | --------------------------- | ---------------------------------------------------------------------------------- |
| A number with a note            | `StatCard` (`ui/stat-card`) | A plain summary figure                                                             |
| A number whose movement matters | `KpiCard` (`kpi-card/`)     | Value, unit, change (`text`, `direction`, `tone`) and a sparkline of recent values |
| Just the trend line             | `Sparkline` (`kpi-card/`)   | A line with no axes beside a number                                                |

- The change shows an arrow and a spoken word (Up, Down, No change), and `tone` (`good`, `bad`, `neutral`) only colors it, so color is never the only signal. A falling weight can be `good`.
- Give the sparkline a `trendLabel` ("Last 7 days") for screen readers; without one it is hidden. It shows the shape, not the values, and does not animate.
- Charts with axes, tooltips and tables are the `chart` module, not this.

## Dashboard layouts

Atlas patterns: [responsive-grid](https://ui-pattern-atlas.pages.dev/patterns/responsive-grid), [bento-grid](https://ui-pattern-atlas.pages.dev/patterns/bento-grid) and [dashboard-layout](https://ui-pattern-atlas.pages.dev/patterns/dashboard-layout) (the map is [atlas-map.md](atlas-map.md)).

| Need                           | Component                                               | Behaviour                                                                                       |
| ------------------------------ | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| A page of sections             | `DashboardLayout` and `DashboardSection` (`dashboard/`) | Sections stacked with the section gap; each is a region named by its heading (h2 by default)    |
| Equal cards, such as KPI cards | `ResponsiveGrid`                                        | 1 column on a phone, 2 from 640px, 3 from 1024px, 4 from 1280px, up to `columns`                |
| Cards of different weight      | `BentoGrid` with `BentoItem span`                       | 1, 2 and 4 columns; `wide`, `tall` or `large` spans apply from 640px and are ignored on a phone |

- Markup order is reading and tab order: put the most important card first. Use at most 1 or 2 big cards.
- The cards inside are `KpiCard`, `StatCard` or `Card`.

## Long pages and scroll areas

Atlas patterns: [sticky-action-bar](https://ui-pattern-atlas.pages.dev/patterns/sticky-action-bar), [scroll-shadows](https://ui-pattern-atlas.pages.dev/patterns/scroll-shadows) and [back-to-top](https://ui-pattern-atlas.pages.dev/patterns/back-to-top) (the map is [atlas-map.md](atlas-map.md)).

| Need                                            | Component                          | Behaviour                                                                                                                       |
| ----------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Save and Cancel of a long form stay reachable   | `StickyActionBar` (`scroll-aids/`) | Sticks to the bottom of its scroll area, keeps the bottom safe area; buttons stack on a phone with the primary first            |
| A list, table or tab row with its own scrolling | `ScrollShadows`                    | A soft shadow on the edge where more content is hidden; a focusable, named region (`label`); `direction` vertical or horizontal |
| A long page                                     | `BackToTop`                        | Appears after 400px, scrolls up (instantly with reduced motion), then focus moves to `#main`                                    |

- Under the app shell's bottom tab bar, give `StickyActionBar` `className="bottom-14"` and `BackToTop` `className="bottom-20"`.
- The shadows are decoration: hidden from screen readers and never take clicks.

## Command palette and shortcuts

Atlas patterns: [command-palette](https://ui-pattern-atlas.pages.dev/patterns/command-palette) and [keyboard-shortcuts-modal](https://ui-pattern-atlas.pages.dev/patterns/keyboard-shortcuts-modal) (the map is [atlas-map.md](atlas-map.md)).

| Need                                                | Component                               | Behaviour                                                                                                                |
| --------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Run an action or jump to a screen from the keyboard | `CommandPalette` (`command-palette/`)   | A dialog with a filtered list of the app's `commands` (label, keywords, group, shortcut, `onSelect`); arrows, Enter, Esc |
| Find pages and content                              | `SearchDialog` (Ctrl+K)                 | Unchanged; the palette does not search content                                                                           |
| See the shortcuts                                   | `ShortcutsModal`                        | Groups of keys and actions, opened with "?"                                                                              |
| Open them                                           | `usePaletteShortcut`, `useShortcutsKey` | Ctrl or Cmd + Shift + P (Ctrl+K too with `{ plainK: true }`, for an app with no search); "?" outside a field             |

- Every command must also be reachable another way (a menu or a button); the palette is a shortcut, not the only door.
- Command labels are short English phrases that start with a verb or "Go to".

## Asking for notification permission

Atlas patterns: [permission-priming](https://ui-pattern-atlas.pages.dev/patterns/permission-priming) and [permission-recovery](https://ui-pattern-atlas.pages.dev/patterns/permission-recovery) (the map is [atlas-map.md](atlas-map.md)).

| Need                                | Component                           | Behaviour                                                                                                       |
| ----------------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Explain why before the browser asks | `PermissionPriming` (`permission/`) | A card with the reason, short examples and "Turn on" / "Not now"; only "Turn on" lets the app call the browser  |
| Help after the browser said "Block" | `PermissionRecovery`                | A card that says what stays off, lists the browser steps and has "Check again"                                  |
| Read and request the permission     | `useNotificationPermission`         | `state` (`granted`, `default`, `denied`, `unsupported`), `refresh`, `request`; re-reads when the tab is focused |

- Show the priming card when `state` is `default`, the recovery card when it is `denied`, and nothing for `granted` or `unsupported`.
- Call `request()` only from the "Turn on" click, never on page load: a browser may block a prompt the owner did not ask for.
- After "Not now", do not ask again in the same visit. The switches in `NotificationSettings` stay available as another way in.

## Choosing and tagging

Atlas patterns: [multi-select](https://ui-pattern-atlas.pages.dev/patterns/multi-select), [tag-input](https://ui-pattern-atlas.pages.dev/patterns/tag-input) and [combobox](https://ui-pattern-atlas.pages.dev/patterns/combobox) (the map is [atlas-map.md](atlas-map.md)).

| Need                                             | Component          | Behaviour                                                                                                                          |
| ------------------------------------------------ | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| One value from a long list, or a typed new value | `Combobox`         | Known list plus the typed value                                                                                                    |
| Several values from a fixed list                 | `MultiSelect`      | Removable chips and a filtered list-box that stays open while you pick; arrows, Enter, Escape, Backspace                           |
| Free-form tags the person types                  | `TagInput`         | Enter or a comma adds a tag (pasted lists too); duplicates and blanks are skipped; `maxTags` limits it; Backspace removes the last |
| 2 to 5 options, one at a time                    | `SegmentedControl` | Always exactly one chosen                                                                                                          |

- `TagInput` never submits the form when Enter is pressed. Chips are removed with their "Remove <value>" buttons; focus then moves to the next chip, or to the field when none is left. Holding Backspace removes no chip. At `maxTags` the field is read-only and a status line says so (`limitMessage`) (#367).

## Repeating schedules

Atlas pattern: [recurrence-picker](https://ui-pattern-atlas.pages.dev/patterns/recurrence-picker) (the map is [atlas-map.md](atlas-map.md)).

| Need                                               | Component                                 | Behaviour                                                                                                                                                                       |
| -------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repeat a routine, a reminder or a recurring record | `RecurrencePicker` (`recurrence-picker/`) | Never, Daily, Weekly (on chosen weekdays) or Monthly (on a day of the month), every 1 to 99 units; a sentence under the controls says the rule and is announced when it changes |
| The rule as a value, and as words                  | `Recurrence`, `describeRecurrence`        | `{ frequency, interval, weekdays (0 = Sunday), monthDay }`; `NO_RECURRENCE` means "Does not repeat"; `normalizeRecurrence` keeps a rule valid                                   |

- The value is controlled (`value`, `onValueChange`). The last weekday cannot be switched off; a month day of 29 to 31 reads "(the last day in shorter months)", so the app must run it that way.
- The picker only edits the rule. Turning a rule into dates (the next occurrences) is the app's or the server's job.

## File uploads

Atlas patterns: [file-upload](https://ui-pattern-atlas.pages.dev/patterns/file-upload) and [upload-queue](https://ui-pattern-atlas.pages.dev/patterns/upload-queue) (the map is [atlas-map.md](atlas-map.md); `image-cropper` stays a skip there).

| Need                                | Component                                       | Behaviour                                                                                                                                                                                  |
| ----------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| One English "Choose file" button    | `FileField`                                     | The real file input stays in the page for the keyboard and screen readers; `onFiles` gets the chosen files; `showFileName` shows the chosen name beside it (#270)                          |
| Take files by drop, paste or button | `FileUpload` (`file-upload/`)                   | A dashed zone with the button inside; `accept`, `maxSize`, `maxFiles` and `currentCount` are the rules; good files go to `onFiles`, the rest are listed with a reason and go to `onReject` |
| Show what is uploading              | `UploadQueue`                                   | One row per `UploadItem`: a picture for an image, the size, a progress bar while `uploading`, the failure reason with a Retry, and a Remove                                                |
| Check files yourself                | `validateFiles`, `matchesAccept`, `formatBytes` | The pure helpers behind the zone                                                                                                                                                           |

- The app owns the queue: it adds an `UploadItem` (`id`, `file`, `status`, `progress`, `error`) for each accepted file, does the upload, and updates the item. The kit does no networking.
- Drop and paste are shortcuts; the button is always there, so keyboard and touch work the same.
- A failure reason is announced (`role="alert"`). Messages are short English phrases.

## Settings list, theme switcher and notification settings

Atlas patterns: [settings-list](https://ui-pattern-atlas.pages.dev/patterns/settings-list), [theme-switcher](https://ui-pattern-atlas.pages.dev/patterns/theme-switcher) and [notification-settings](https://ui-pattern-atlas.pages.dev/patterns/notification-settings) (the map is [atlas-map.md](atlas-map.md)).

| Need                                | Component                                    | Behaviour                                                                                                                                  |
| ----------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| A settings page of grouped rows     | `SettingsGroup`, `SettingsRow` (`settings/`) | A titled section with a list; each row has a label, a description and one control or value; the label names the control                    |
| Choose light, dark or system        | `ThemeSwitcher`                              | A segmented control that reads and applies the stored theme, or reports changes when `value` is passed; hidden with fewer than two choices |
| Choose which notifications arrive   | `NotificationSettings`                       | One switch per category, saved at once; off and disabled until the browser permission is `granted`, with a hint for `default` and `denied` |
| A compact theme menu in the app bar | `ThemeToggle` (layout)                       | Unchanged; use `ThemeSwitcher` on the settings page where the choice should be visible at once                                             |

- Pass `controlId` to a row that has a control, so the label is the control's accessible name and a tap on it reaches the control.
- A switch applies at once; for a value saved with a form, use a field and a Save button instead.
- On a phone the control wraps under the row text, so nothing scrolls sideways at 360px.

## Motion (#163)

Atlas patterns: [page-transition](https://ui-pattern-atlas.pages.dev/patterns/page-transition), [expand-collapse-motion](https://ui-pattern-atlas.pages.dev/patterns/expand-collapse-motion), [stagger](https://ui-pattern-atlas.pages.dev/patterns/stagger), [fade](https://ui-pattern-atlas.pages.dev/patterns/fade), [slide](https://ui-pattern-atlas.pages.dev/patterns/slide), [spring](https://ui-pattern-atlas.pages.dev/patterns/spring) and [ease-in-out](https://ui-pattern-atlas.pages.dev/patterns/ease-in-out) (the map is [atlas-map.md](atlas-map.md)).

| Need                                   | Component                          | Use it for                                                                              |
| -------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------- |
| One block that appears                 | `Reveal` (`motion/reveal`)         | `variant`: `fade`, `slide-up`, `slide-down`, `slide-start`, `slide-end`, `pop` (spring) |
| A list or group that appears in order  | `Stagger` (`motion/reveal`)        | Each child enters one step after the one before; `as="ul"` keeps list semantics         |
| A new screen after navigation          | `PageTransition` (`motion/reveal`) | Wrap the routed content and pass the path as `routeKey`                                 |
| A block that opens and closes in place | `Collapse` (`motion/collapse`)     | Content under a button you own; for a plain question and answer use `Disclosure`        |

- The durations and eases are the tokens `--duration-fast|normal|slow`, `--ease-in`, `--ease-out`, `--ease-in-out`, `--ease-spring`, `--stagger-step` and `--slide-distance` ([design-tokens.md](design-tokens.md)). Enter with ease-out, leave with ease-in, move between two places with ease-in-out, and use the spring only for a small pop that confirms an action.
- Under `prefers-reduced-motion` the tokens turn the durations to 0 and every component removes its animation, so content just appears. Nothing is hidden before it animates, so screen readers and the keyboard order do not change.
- `Collapse` needs a trigger from the caller with `aria-expanded` and `aria-controls`. A closed block is `inert` and `aria-hidden`, so its buttons cannot be focused.
- `PageTransition` animates only the entering screen: the old one is replaced at once. `Stagger` waits at most 8 steps, so a long list does not appear late.
- Not built: micro-interaction, shake on error, bounce and other decorative motion (the atlas map explains each skip).

## Welcome, setup checklist, coach marks and what's new

Atlas patterns: [welcome-screen](https://ui-pattern-atlas.pages.dev/patterns/welcome-screen), [setup-checklist](https://ui-pattern-atlas.pages.dev/patterns/setup-checklist), [coach-mark](https://ui-pattern-atlas.pages.dev/patterns/coach-mark) and [whats-new](https://ui-pattern-atlas.pages.dev/patterns/whats-new) (the map is [atlas-map.md](atlas-map.md)).

| Need                               | Component                       | Behaviour                                                                                               |
| ---------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------- |
| A first visit: what the app is for | `WelcomeScreen` (`onboarding/`) | A title, one sentence, up to three highlights, "Get started" and an optional skip                       |
| What is left to set up             | `SetupChecklist`                | Steps with done state, an action per open step and a progress bar; about five steps at most             |
| A one-time tip on a control        | `CoachMark`                     | A popover beside the wrapped control; "Got it", or Next and Skip tour with a step count; takes no focus |
| What changed since the last visit  | `WhatsNew`                      | A dialog with releases, newest first; show it once after an update                                      |

- Each is shown once: the app stores a "seen" flag (or the last seen version for `WhatsNew`) and does not show it again.
- A coach mark never blocks the control it points at, and every tip's information is also reachable without it.
- Keep text short and in English; a checklist step names what the owner does, not what the app does.

## Success and reduced motion (#162)

Atlas patterns: [success-checkmark](https://ui-pattern-atlas.pages.dev/patterns/success-checkmark), [confetti](https://ui-pattern-atlas.pages.dev/patterns/confetti), [success-screen](https://ui-pattern-atlas.pages.dev/patterns/success-screen) and [reduced-motion](https://ui-pattern-atlas.pages.dev/patterns/reduced-motion) (the map is [atlas-map.md](atlas-map.md)).

| Need                                   | Component                                                 | Use it for                                                                  |
| -------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------- |
| A small "done" mark beside a result    | `SuccessCheckmark` (`success/`)                           | A drawn circle and check; says "Saved" (`label`) politely to screen readers |
| A whole screen after a finished action | `SuccessScreen` (`success/`)                              | Checkmark, one title, an optional line and the next step                    |
| A burst for a goal level reached       | `Confetti` (`success/`) or `celebrate` on `SuccessScreen` | Once per level, never for an ordinary save                                  |
| Your own animation that needs JS       | `useReducedMotion()` (`lib/use-reduced-motion`)           | True while the device asks for less motion; follows changes                 |

- **Which one.** An ordinary save is a toast. Use `SuccessScreen` only when the action ends a flow (a finished workout, a submitted form) and the next step is a choice. Confetti is for a goal level reached (ADR-0032), at most once per level.
- **The reduced-motion rule.** Styles that only transition need no code: the `--duration-*` tokens are 0 and the `motion-reduce:` variants remove animations. Write `motion-reduce:animate-none!` with the `!` on an element that animates with `data-[state=…]:animate-in`: that rule is more specific and wins over the plain class (#449). `showcase/tests/reduced-motion.pw.ts` opens and closes every overlay under the setting; add a new overlay there. A component that mounts pieces or runs a timer reads `useReducedMotion()`. Under the setting the checkmark is complete at once and confetti renders nothing and calls `onDone` immediately. Never let the result depend on the animation: the text says it too.
- **Screen readers.** `SuccessCheckmark` is a polite status. Inside `SuccessScreen` it is decorative, so the title is announced once. Confetti is hidden from screen readers.
- Confetti fills the nearest positioned parent, ignores the pointer, and its pieces follow a fixed formula (the same burst every time, at most 60 pieces).

## Streaks, badges and completion marks (#161)

Atlas patterns: [streak](https://ui-pattern-atlas.pages.dev/patterns/streak), [achievement-badge](https://ui-pattern-atlas.pages.dev/patterns/achievement-badge), [completion-stamp](https://ui-pattern-atlas.pages.dev/patterns/completion-stamp) and [completed-task-strikethrough](https://ui-pattern-atlas.pages.dev/patterns/completed-task-strikethrough) (the map is [atlas-map.md](atlas-map.md)).

| Need                           | Component                           | Use it for                                                          |
| ------------------------------ | ----------------------------------- | ------------------------------------------------------------------- |
| Days or weeks in a row         | `Streak` (`achievement/`)           | `count`, `best`, a `note`, and `week` marks (oldest first)          |
| A milestone, earned or not yet | `AchievementBadge` (`achievement/`) | `earned`, with a `date` once earned; a locked one reads "Locked"    |
| A finished goal, level or list | `CompletionStamp` (`achievement/`)  | A rotated "Done" mark with an optional date, placed by your classes |
| A task that is done            | `CompletedText` (`achievement/`)    | The label next to a checkbox: crossed out, with a hidden "Done:"    |

- **Never only color or a line.** The streak is a count in words, the badge says "Earned" or "Locked" (solid or dashed border), the stamp is text, and a crossed-out task starts with a hidden "Done:" for screen readers.
- These are still marks: no motion, so no reduced-motion handling. For a celebration on reaching a level use the success components (#162), at most once per level.
- Use them with the goal levels (the data stays in the apps, ADR-0032): the stamp for a level reached, the streak for a habit, the badge for a milestone.

## Sortable list and kanban board (#152)

Atlas patterns: [sortable-list](https://ui-pattern-atlas.pages.dev/patterns/sortable-list), [kanban-board](https://ui-pattern-atlas.pages.dev/patterns/kanban-board) and [drag-and-drop](https://ui-pattern-atlas.pages.dev/patterns/drag-and-drop) (the map is [atlas-map.md](atlas-map.md)).

| Need                                       | Component                    | Use it for                                             |
| ------------------------------------------ | ---------------------------- | ------------------------------------------------------ |
| Put one list in order                      | `SortableList` (`sortable/`) | Exercises in a workout, routine steps, a priority list |
| Move cards between columns and within them | `KanbanBoard` (`sortable/`)  | Status columns such as To do, Doing and Done           |

- **Controlled.** Both take the items (or the columns) and call `onChange` once with the new arrangement, when an item is dropped by pointer or by key. Moves before the drop are a draft inside the component, so an app can save on each `onChange` (#390). `getLabel` names an item for the grip button and the announcements.
- **Drag by the grip only.** The grip button (44px, 48px on touch) starts a drag, so the card's own links and buttons keep working and a page still scrolls by touch. No drag library is used.
- **Keyboard.** On the grip: Space or Enter picks the item up, Up and Down move it, Left and Right move a card to the next column (board), Space or Enter drops it, Escape puts it back without a change, and tabbing or clicking away drops it. Each step is announced in a polite live region ("Moved Squat, position 2 of 4"), and the grip keeps focus when a card changes column.
- **Another language (#391).** `labels={{ help, grip, announce }}` sets every text, and `announce({ step, item, position, count, column })` returns the sentence for each step. In the same way `ConfirmDelete` takes `title(name)`, `confirmLabel`, `cancelLabel` and `workingLabel`, `AutosaveIndicator` takes `labels`, and `RetryButton` takes its text as children and `pendingLabel`. English stays the default.
- **Not for** long lists that need paging or a table's rows (use the data table), and not when the order is computed (sort by a field instead).
- Save the order in the app: the components only report it.

## Touch targets

- Button, Input, NativeSelect and the Select trigger are 40px tall on a desktop (`h-10`; Button `sm` is `h-9`, `lg` is `h-12`, `icon` is `size-10`) and at least 48px on touch screens (`pointer-coarse:min-h-12`, icon `size-12`) (user decision, 2026-11-26, #1125).
- Touch screens (`pointer-coarse`) get at least 44×44px (`--touch-target`) on every other control: SegmentedControl segments (`pointer-coarse:min-h-11`), the Dialog, Sheet and Drawer close buttons (`pointer-coarse:size-11`), and Checkbox and Switch (an invisible `::after` area: 44px and 46×62px).
- A narrow desktop window with a mouse pointer keeps 40px on Button, Input and NativeSelect. There is no `max-md:` rule; the 44px rule follows the pointer, not the viewport width (user decision, 2026-11-26, #1103).

## Pointer cursor

- Clickable kit controls show a pointer cursor on hover (`cursor-pointer`): Button, NativeSelect, the Select trigger and items, dropdown menu items, SegmentedControl segments, Checkbox and Switch. Disabled Button, Select trigger, Checkbox and Switch show `cursor-not-allowed` (user decision, 2026-11-26, #1126).
- It is set per component, not in the shared base CSS, because a utility class such as `cursor-default` beats a base rule and the design-tokens package would need a release.

## AI suggestions, context and feedback

Atlas patterns: [suggested-prompts](https://ui-pattern-atlas.pages.dev/patterns/suggested-prompts), [context-pills](https://ui-pattern-atlas.pages.dev/patterns/context-pills), [response-feedback](https://ui-pattern-atlas.pages.dev/patterns/response-feedback) and [regenerate-response](https://ui-pattern-atlas.pages.dev/patterns/regenerate-response) (the map is [atlas-map.md](atlas-map.md)). The parts live in `ai-assist/`.

| Moment                                | Component                                     | Behaviour                                                                                                       |
| ------------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| An empty chat or a new page           | `SuggestedPrompts` (`prompts`, `onSelect`)    | A named group of buttons; pressing one reports its text; show three or four chosen for the current page         |
| What the assistant uses for an answer | `ContextPills` (`items`)                      | A named list of pills; a pill with `onRemove` has a "Remove <label>" button; nothing is drawn for an empty list |
| After an answer                       | `ResponseFeedback` (`value`, `onChange`)      | "Good answer" and "Bad answer" toggle buttons with `aria-pressed`; a second press clears the choice             |
| After the last answer                 | `RegenerateResponse` (`onRegenerate`, `busy`) | A ghost button; while `busy` it says "Regenerating" and ignores presses but keeps focus                         |

- Show `RegenerateResponse` only on the last answer, and `ResponseFeedback` under each answer the owner may rate.
- Put the pills above the prompt box and the suggestions in the empty chat, so they do not compete with the answer.

## AI tool approval and steps

Atlas patterns: [tool-approval](https://ui-pattern-atlas.pages.dev/patterns/tool-approval) and [agent-steps](https://ui-pattern-atlas.pages.dev/patterns/agent-steps) (the map is [atlas-map.md](atlas-map.md)). The parts live in `ai-agent/`.

| Moment                         | Component                                     | Behaviour                                                                                                                                                                                                                                    |
| ------------------------------ | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A tool wants to change data    | `ToolApproval` (`tool`, `summary`, `changes`) | Names the tool and app, lists what will change, asks Allow or Refuse; focus starts on Allow, but stays in a field the person is typing in, and the request is announced instead (#373); after the answer the buttons give way to the outcome |
| A change that cannot be undone | `ToolApproval` with `destructive`             | Red border and a destructive Allow button; focus starts on Refuse; set `approveLabel` to the verb ("Delete")                                                                                                                                 |
| A turn that uses several tools | `AgentSteps` (`steps`)                        | A numbered list with an icon and the state in words for each step, and a status line "2 of 4 steps done"                                                                                                                                     |

- Read-only tools need no approval; show them as an `AgentSteps` item. Ask only for tools that change data.
- Escape does not answer a request: the owner decides with a button.

## Search suggestions, recent searches and highlights

Atlas patterns: [search-suggestions](https://ui-pattern-atlas.pages.dev/patterns/search-suggestions), [recent-searches](https://ui-pattern-atlas.pages.dev/patterns/recent-searches) and [search-term-highlight](https://ui-pattern-atlas.pages.dev/patterns/search-term-highlight) (the map is [atlas-map.md](atlas-map.md)). The parts live in `search-assist/`; `SearchDialog` keeps its own list and can adopt them later.

| Moment                            | Component                                                     | Behaviour                                                                                                                               |
| --------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| The owner types in a search field | `SearchSuggestions` (`query`, `suggestions`, `onSelect`)      | A named list under the field; matched words are bold; Up, Down, Home and End move between rows; `emptyMessage` shows when there is none |
| The search field is empty         | `RecentSearches` (`items`, `onSelect`, `onRemove`, `onClear`) | Rows that run a search again, a "Remove <search>" button per row and "Clear all"; nothing is drawn for an empty list                    |
| Keep the list on this device      | `useRecentSearches(storageKey, limit)`                        | Newest first, no duplicates (ignoring case), blank text skipped, default 8; blocked storage is ignored                                  |
| Show why a result matched         | `SearchTermHighlight` (`text`, `query`)                       | Every word of the query is marked with `<mark>` (bold with a tinted background); `splitByTerms` gives the parts for other markup        |

- Use one `storageKey` per app and field, for example `money-ledger:search`. Do not store anything the owner would not want on a shared device.
- Show suggestions while the field has text and recent searches while it is empty, never both.

## Search filters, filter chips and sort

Atlas patterns: [search-scope-tabs](https://ui-pattern-atlas.pages.dev/patterns/search-scope-tabs), [search-filters](https://ui-pattern-atlas.pages.dev/patterns/search-filters), [filter-chip](https://ui-pattern-atlas.pages.dev/patterns/filter-chip), [search-sort](https://ui-pattern-atlas.pages.dev/patterns/search-sort) and [no-filter-results](https://ui-pattern-atlas.pages.dev/patterns/no-filter-results) (the map is [atlas-map.md](atlas-map.md)). The parts live in `search-filter/`. `ListToolbar` is the select-based bar; use these when a list has a few short filters that read well as chips.

| Moment                    | Component                                                    | Behaviour                                                                                                                                              |
| ------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Choose filters for a list | `SearchFilters` (`groups`, `onChange`, `onClearAll`)         | One named group of toggle chips per filter; under them a named "Active filters" list with a removable chip for each filter that is on, and "Clear all" |
| Show one applied filter   | `FilterChip` (`label`, `value`, `onRemove`)                  | "Category: Food" with a remove button named "Remove filter Category: Food" and a 44px press area                                                       |
| Switch the result scope   | `SearchScopeTabs` (`scopes`, `value`, `onChange`, `panelId`) | A tab list ("All 12", "Pages 4"): each tab shows its count, arrows, Home and End choose, and a polite status says what the scope found                 |
| Order the list            | `SearchSort` (`options`, `value`, `onChange`)                | A labelled native select ("Sort by"); the page sorts its own rows                                                                                      |
| Filters leave no row      | `NoFilterResults` (`empty-states`)                           | Names the empty list and offers "Reset filters"; call `onClearAll` there                                                                               |

- The page owns the values and filters its own rows; keep them in the URL (`list-query.ts`) so the back button works.
- Show the result count (`ListToolbar` has one) so the owner sees what the filters did.
- Use `ToggleChips` alone when the choices are not filters (a day or a split); use `SearchFilters` when applied filters must be visible and removable.

## Feedback form

Not an Atlas pattern; it is the kit side of project-standards `features.feedback` (#1328, card #269).

| Moment                             | Component                                          | Behaviour                                                                                                                                                            |
| ---------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Let the owner send feedback in-app | `FeedbackButton` (`onSend({ category, message })`) | A button that opens a dialog: Bug, Idea or Other, a message of 1 to 2000 characters with a counter, Send; "sent" is a status, a failure an alert that keeps the text |

- Pass the app's `sendFeedback` (from `frontend/src/lib/feedback.ts`) as `onSend`. The component stores nothing and adds no tracking.

## Version history and edit conflicts

Atlas patterns: [version-history](https://ui-pattern-atlas.pages.dev/patterns/version-history) and [edit-conflict](https://ui-pattern-atlas.pages.dev/patterns/edit-conflict).

| Moment                                      | Component                                                         | Behaviour                                                                                                                               |
| ------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Show the saved versions of a long text      | `VersionHistory` (`versions`, `currentId`, `onRestore`, `onView`) | Newest first; the current version is marked in words; every other row has Restore (and View), named with its time; the app formats `at` |
| A save found a newer version from elsewhere | `EditConflictNotice` (`changedAt`, `onLoadTheirs`, `onKeepMine`)  | An alert with two choices, Load their version and Keep mine and overwrite; nothing is overwritten until one is pressed                  |

- The server detects the conflict (send the version or `updatedAt` you opened and answer 409 when it changed); the notice only asks the owner.
- Restoring writes a new version, so the history is never rewritten. For plan changes with old and new values use `RevisionHistory`.

## AI chat

Atlas patterns: [chat-interface](https://ui-pattern-atlas.pages.dev/patterns/chat-interface), [streaming-text](https://ui-pattern-atlas.pages.dev/patterns/streaming-text), [thinking-indicator](https://ui-pattern-atlas.pages.dev/patterns/thinking-indicator) and [prompt-input](https://ui-pattern-atlas.pages.dev/patterns/prompt-input) (the map is [atlas-map.md](atlas-map.md)). The parts live in `ai-chat/`; the top bar button and panel (`layout/ai-shell`) is one use of them.

| Moment                                 | Component                                       | Behaviour                                                                                                                                                                            |
| -------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| The list of messages                   | `ChatInterface` (`messages`, `status`, `empty`) | A named log that announces new messages politely; the owner on the right, the assistant on the left, both with a visible name; follows the newest text unless the reader scrolled up |
| The assistant has the message, no text | `ThinkingIndicator`                             | A status region with the words "Thinking"; the dots pulse only when motion is allowed                                                                                                |
| Text that arrives in pieces            | `StreamingText` (`text`, `streaming`)           | Pass the whole text so far; a caret follows it and the element is `aria-busy`, so a screen reader waits for the end                                                                  |
| Where the owner types                  | `PromptInput` (`onSubmit`, `busy`, `onStop`)    | Enter sends, Shift+Enter adds a line, Enter during IME composing only confirms; while `busy` with `onStop` the button is "Stop"                                                      |

- Use `ThinkingIndicator` until the first text arrives, then `status="streaming"`; do not show both.
- A message can carry rich `content` and a `footer` (steps, feedback) instead of plain `text`.

## Long lists

Atlas patterns: [virtualized-list](https://ui-pattern-atlas.pages.dev/patterns/virtualized-list), [infinite-scroll](https://ui-pattern-atlas.pages.dev/patterns/infinite-scroll) and [load-more](https://ui-pattern-atlas.pages.dev/patterns/load-more) (the map is [atlas-map.md](atlas-map.md)). The parts live in `long-list/`; none needs a package.

| Moment                                     | Component                                                                           | Behaviour                                                                                                                                        |
| ------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Thousands of rows that are already loaded  | `VirtualizedList` (`items`, `rowHeight`, `height`, `renderItem`, `getKey`, `label`) | Draws only the rows in view plus `overscan`; fixed row height; a focusable, named scroll region; each row has `aria-posinset` and `aria-setsize` |
| A history that grows as the reader scrolls | `InfiniteScroll` (`hasMore`, `loading`, `error`, `onLoadMore`)                      | Calls `onLoadMore` when the end comes near; never while loading or after an error; keeps the Load more button for the keyboard                   |
| A page of rows the reader asks for         | `LoadMore` (`hasMore`, `loading`, `error`, `loadedCount`, `onLoadMore`)             | "Load more", "Loading", an alert with "Try again", and "All 120 loaded"; presses are ignored while loading, and focus stays on the button        |

- Pick `LoadMore` for a short history, `InfiniteScroll` for a feed, and `VirtualizedList` when the rows are all in memory and the list is long (thousands). Combine `VirtualizedList` with `LoadMore` below it for a paged source.
- Rows of `VirtualizedList` must all have the same height. For rows of different height use `InfiniteScroll` and keep each page short.
- Keep the total in view ("5,000 entries") near the list; do not hide the length.

## Touch actions on lists

Atlas patterns: [swipe-to-delete](https://ui-pattern-atlas.pages.dev/patterns/swipe-to-delete), [long-press](https://ui-pattern-atlas.pages.dev/patterns/long-press) and [pull-to-refresh](https://ui-pattern-atlas.pages.dev/patterns/pull-to-refresh) (the map is [atlas-map.md](atlas-map.md)). The parts live in `touch-actions/`. Each one is a shortcut for touch, never the only way: the same action stays reachable with a visible control.

| Moment                     | Component                                            | Behaviour                                                                                                                                                                                                               |
| -------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Remove a row with a drag   | `SwipeToDelete` (`itemLabel`, `onDelete`)            | Drag left to show a Delete button (88px); past half keeps it open; the button is always in the page, named "Delete Lunch", and focusing it opens the row. `hasOwnDelete` leaves that button out while the row is closed |
| Extra actions on a row     | `useLongPress` (`onLongPress`, `delay`, `tolerance`) | Spread on the row; fires after 500ms of holding; moving more than 10px (a scroll) cancels it; the browser's touch callout is off                                                                                        |
| Reload a list from the top | `PullToRefresh` (`onRefresh`)                        | Touch only, from the top of the scroll area; says "Pull to refresh", "Release to refresh" and "Refreshing"; a "Refresh" button appears on focus                                                                         |

- Set `hasOwnDelete` on a `SwipeToDelete` only when the row content shows a Delete button of its own (#463). A keyboard or screen reader user then meets one Delete per row instead of two; a drag still opens the row. Without a visible Delete in the row, leave it off: the button behind the row is the only one.
- After `SwipeToDelete` deletes, call `toastWithUndo` so a slip is cheap to undo.
- A long press must have a visible twin (a "More" button on the row). The same goes for refresh: keep the "Refresh" button reachable by keyboard.
- Dragging is horizontal only for `SwipeToDelete` (`touch-action: pan-y`), so the page keeps scrolling.

## Leaving a changed form

`const { guard, dialogProps } = useUnsavedChanges({ dirty, navigate: useNavigate() })` with `<UnsavedChangesDialog {...dialogProps} />` (`components/unsaved-changes`) asks before typed text is lost. Closing or reloading the tab shows the browser's own prompt.

- With `navigate` it also asks when a link inside the app is clicked and when Back is pressed (#460). For Back it keeps one extra history entry on top of the page while the form is dirty, and takes it off when the form is clean. Use one such hook per page.
- Without `navigate` nothing touches links or the history; the app then asks itself with `guard(() => navigate('/'))`.
- A navigation made by code always goes through `guard`, also a search result (`guardNavigation`, #404).
- A form that opens another page after its save calls `navigate(path, { replace: onUnsavedEntry() })` in the same step as it turns clean. Otherwise Back stops at the form twice.

## Session timeout warning

`<SessionTimeoutWarning expiresAt={session.expiresAt} onExtend={refreshSession} onSignOut={signOut} />` (`components/session-timeout`) warns before the session ends so a half-filled form is not lost. Mount it once near the app root.

- `expiresAt` is when the session ends (a `Date`, a timestamp or an ISO string); `null` or `undefined` means unknown and nothing shows. `warnBeforeMs` is the warning window, 2 minutes by default.
- In the window a dialog shows a countdown, "Stay signed in" and "Sign out" (only when `onSignOut` is given). A polite status line for screen readers changes once a minute.
- "Stay signed in" calls `onExtend` (for example a request that refreshes the session). The dialog does not close by itself: it closes when the app passes a later `expiresAt`. If `onExtend` fails the dialog stays and says so.
- At `expiresAt` it renders the `SessionExpired` screen (`signInHref` or `onSignIn` go to it).
- `useSessionTimeout({ expiresAt, warnBeforeMs, onExtend })` returns `{ status, remainingMs, extend, extending, failed }` for an app that wants its own banner; `status` is `active`, `warning` or `expired`.
- The expiry time has to come from the shared sign-in. Until an app passes it, mount nothing; the 401 redirect in `session-watch.ts` keeps working as before.

## Relative time

`formatRelative(date, now?)` in `lib/format.ts` writes a recent moment in English: "just now" (under a minute), "3 min. ago", "2 hr. ago" (same Asia/Seoul day), "yesterday", then the date ("Dec 21, 2026"). A future moment mirrors it ("in 5 min.", "tomorrow"). `formatDateTime(date)` gives the full text, "Dec 23, 2026, 12:00 PM" in Seoul time. A value that is not a moment gives an empty string.

`<RelativeTime date={comment.createdAt} />` (`components/relative-time`) renders it as a `<time dateTime>` that refreshes every minute, with the full date and time in a Tooltip on pointer hover and in `sr-only` text for screen readers. It is not a tab stop, so a long list keeps a short tab order; the tooltip never shows on touch, so keep the full date where a person needs it (a detail page).

## Verification results (2026-10-22)

We connected workout-memo's installed copy and the packages above (installed in a temporary working folder with `--ignore-scripts`) to a virtual slot 99 app and verified.

- 23 tests, `tsc`, and ESLint pass
- Text contrast of buttons, badges, labels, and descriptions measured in the installed Chrome: light minimum 4.74:1, dark minimum 6.02:1 (WCAG AA 4.5:1 or more)
- Touch device emulation (360px): buttons, inputs, and select boxes are 44px tall, and the checkbox press area is 44px
- Opening and choosing in the select box with the keyboard, toast display
- 0px horizontal overflow at 360px and 1280px, in both light and dark

|        | Light                                            | Dark                                           |
| ------ | ------------------------------------------------ | ---------------------------------------------- |
| 360px  | ![360px light](ui-components/ui-360-light.png)   | ![360px dark](ui-components/ui-360-dark.png)   |
| 1280px | ![1280px light](ui-components/ui-1280-light.png) | ![1280px dark](ui-components/ui-1280-dark.png) |
