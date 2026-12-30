# UI element spec

The exact spec of every UI element the kit exports (with the icon map from #70), so the apps and reviews check against one source (#68). Each section lists the values the component has, read from the code, and under "Differs from the spec" every place where it still breaks the rules below (the open list is at the end).

Rules the spec holds every element to ([guidelines](guidelines.md), `AGENTS.project.md`):

| Rule                    | Value                                                                                                                                                                                                                                                                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Control height          | 40px on a pointer screen, 48px on touch (`pointer-coarse:`); a small visual control (checkbox, switch, icon) keeps a 44px press area on every screen                                                                                                                                                                     |
| Text size               | 12px minimum; sizes come from the type scale tokens (`text-body` 16, `text-body-sm` 14, `text-caption` 14 muted, `text-meta` 12 muted, `h1` to `h4`), never a raw `text-sm`, `text-xs`, `text-lg` or pixel size                                                                                                          |
| Cursor                  | `cursor-pointer` on every control that acts on click; `cursor-not-allowed` on a disabled one                                                                                                                                                                                                                             |
| Focus                   | Visible ring `ring-[3px] ring-ring`, never removed, the same full strength on every control, also on a destructive button; the ring reaches 3:1 on every surface in both modes (#375). The Delete button of `SwipeToDelete` is clipped by its row, so it draws a 2px line in `destructive-foreground` 4px inside the red |
| Invalid                 | `border-destructive` plus `ring-destructive`, announced with `aria-invalid`                                                                                                                                                                                                                                              |
| Control border          | `border-input` on anything the person can press or type in: at least 3:1 in both modes (#375). Dividers, cards and chips keep the light `border-border`                                                                                                                                                                  |
| Disabled                | `opacity-50`                                                                                                                                                                                                                                                                                                             |
| Colors, spacing, radius | Tokens from `@sirloinbh/design-tokens` only: no color codes, no `text-white`, no `bg-black/50`, no arbitrary radius or width                                                                                                                                                                                             |
| Spacing steps           | 4px steps (`1` = 4px); half steps such as `px-3.5` are not used for padding, margin or gap (#108); positions and sizes such as the `Switch` thumb offset `translate-x-0.5`, its press area `after:-inset-3.5` or a `size-3.5` icon are not spacing                                                                       |
| Radius                  | `--radius` is 10px: `rounded-sm` 6, `rounded-md` 8 (controls, fields, menus), `rounded-lg` 10 (dialog, sheet, drawer), `rounded-xl` 14 (card, empty state), `rounded-full` (chips, avatars, switch)                                                                                                                      |
| Motion                  | Every animation turns off under `motion-reduce:`                                                                                                                                                                                                                                                                         |

How to read a section: "pointer" is the default screen, "touch" is `pointer-coarse:`; 1 Tailwind unit is 4px; "inherited" names the component the value comes from. States not listed are not styled.

Shared field look (Input, Textarea, NativeSelect, `src/components/ui/input-styles.ts`): `w-full min-w-0 rounded-md border border-input bg-transparent px-3 text-body shadow-xs md:text-body-sm md:pointer-coarse:text-body dark:bg-foreground/5`; hover none; focus `border-ring ring-[3px] ring-ring`; invalid `border-destructive ring-destructive`; disabled `opacity-50 cursor-not-allowed pointer-events-none`; placeholder `text-muted-foreground`.

# Page layout

The page-level parts every app shares: page padding, gaps, content width, top bar and sidebar.

| Item                                                                  | Mobile (<768px)                                                                                                        | md (>=768px)                                                            | lg (>=1024px)  | Where                                                                                                                                                                                                                                                                                                                 |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page padding (`--page-x`, left/right)                                 | 16px (1rem)                                                                                                            | 24px (1.5rem)                                                           | 32px (2rem)    | `main`: `px-[max(var(--page-x),env(safe-area-inset-left))]` (app-shell.tsx:143); footer `px-[var(--page-x)]` (app-shell.tsx:147, no safe-area max)                                                                                                                                                                    |
| Page padding (top/bottom)                                             | `py-6` 24px                                                                                                            | 24px                                                                    | 24px           | `main`, app-shell.tsx:143 (fixed, not a token)                                                                                                                                                                                                                                                                        |
| Section gap (`--section-gap`)                                         | 24px                                                                                                                   | 32px                                                                    | 32px           | token only; AppShell does not use it, pages apply it                                                                                                                                                                                                                                                                  |
| Card grid / stack gap (`--stack-gap`, "between cards and form items") | 12px                                                                                                                   | 16px                                                                    | 16px           | token only (design-tokens.md:59); no component applies it                                                                                                                                                                                                                                                             |
| Form field gap                                                        | no token of its own: `--stack-gap` per docs (12/16px)                                                                  |                                                                         |                | Code: `gap-2` (8px) label-to-control inside a field (list-toolbar.tsx:73,115); `gap-3` (12px) between fields in a toolbar (list-toolbar.tsx:67,71); `gap-2` (8px) between controls in a row (backup-section.tsx:89, period-nav.tsx:44); `Card` `gap-6` 24px (ui/card.tsx:9); `Dialog` `gap-4` 16px (ui/dialog.tsx:62) |
| Content max width (`--content-max`)                                   | 100%                                                                                                                   | 48rem = 768px                                                           | 72rem = 1152px | `main`: `mx-auto w-full max-w-[var(--content-max)]` (app-shell.tsx:143). It limits only the body column to the right of the sidebar, not the viewport                                                                                                                                                                 |
| Top bar height                                                        | `h-14` 56px + `env(safe-area-inset-top)`                                                                               | same                                                                    | same           | header inner row `h-14` (app-shell.tsx:89); header is `sticky top-0 border-b pt-[env(safe-area-inset-top)]` (line 88)                                                                                                                                                                                                 |
| Top bar side padding                                                  | `pl/pr max(safe-area, var(--page-x))` = 16px                                                                           | 24px, 32px from lg (same as the body)                                   | 32px           |
| Sidebar width                                                         | hidden; Sheet menu `w-72` = 288px (app-shell.tsx:96)                                                                   | 15rem = 240px (`md:grid-cols-[15rem_minmax(0,1fr)]`, app-shell.tsx:133) | 240px          | `aside` is `sticky top-[calc(3.5rem+env(safe-area-inset-top))] h-[calc(100dvh-3.5rem-env(safe-area-inset-top))]` with `border-r bg-sidebar` (line 134); docs/layout.md:28 says 240px, matches                                                                                                                         |
| Menu item                                                             | `min-h-10` 40px pointer, `pointer-coarse:min-h-12` 48px; `px-3 gap-3 rounded-md text-body-sm`; list `gap-1 p-2`        |                                                                         |                |
| Footer                                                                | `border-t pt-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] text-caption`, side padding `max(--page-x, safe-area-left)` |                                                                         |                |

## Differs from the spec (page level)

- docs/design-tokens.md:86 says touch targets are 44px; AGENTS.project.md says 48px on touch (the code uses 48 in Button, 44 only in NavList).
- docs/layout.md:28 says the body takes the remaining width "up to `--content-max`"; the cap applies to the column beside the 240px sidebar, so it only bites when viewport minus 240px exceeds it: 768px cap from about 1008px viewport, and from 1024px the cap is 1152px, reached only above about 1392px. Between 768px and 1007px the body just fills the column.
- `--section-gap`, `--stack-gap` are defined and documented but used by no shared component (grep of `src/`: no hit); pages must apply them by hand.

# Icons

Every app shows the same icon for the same meaning, at the same size, from one map: `src/lib/icons.ts` (#70). All icons come from `lucide-react` ([ADR-0001](adr/0001-shadcn-ui-icons-emoji.md)). The kit and the apps import common icons from `lib/icons`, not from `lucide-react`; an icon with no meaning in the table (a one-off picture for a menu item, such as `Dumbbell`) is still imported from `lucide-react`.

## Icon by meaning

| Meaning                       | Export                                            | Lucide icon              | Not this                                       |
| ----------------------------- | ------------------------------------------------- | ------------------------ | ---------------------------------------------- |
| Add, create                   | `AddIcon`                                         | `Plus`                   | `CirclePlus`, `SquarePlus`                     |
| Remove one, decrease          | `RemoveIcon`                                      | `Minus`                  | `CircleMinus`, `SquareMinus`                   |
| Edit                          | `EditIcon`                                        | `Pencil`                 | `Pen`, `PenLine`, `SquarePen`, `Edit`          |
| Delete                        | `DeleteIcon`                                      | `Trash2`                 | `Trash`, `Eraser`                              |
| Save                          | `SaveIcon`                                        | `Save`                   | `SaveAll`                                      |
| Close, dismiss                | `CloseIcon`                                       | `X`                      | `XCircle`, `CircleX`                           |
| Confirm, selected             | `ConfirmIcon`                                     | `Check`                  | `CheckCheck`                                   |
| Back to the previous screen   | `BackIcon`                                        | `ArrowLeft`              | `MoveLeft`, `Undo2`                            |
| Previous item or period       | `PreviousIcon`                                    | `ChevronLeft`            | `ChevronsLeft`                                 |
| Next item or period           | `NextIcon`                                        | `ChevronRight`           | `ChevronsRight`                                |
| Expand, open a list           | `ExpandIcon`                                      | `ChevronDown`            | `ArrowDown`, `ChevronsDown`                    |
| Collapse                      | `CollapseIcon`                                    | `ChevronUp`              | `ArrowUp`, `ChevronsUp`                        |
| Search                        | `SearchIcon`                                      | `Search`                 | `ScanSearch`, `TextSearch`                     |
| Filter                        | `FilterIcon`                                      | `ListFilter`             | `Filter`, `Funnel`                             |
| Sort                          | `SortIcon`                                        | `ArrowUpDown`            | `ArrowDownUp`, `ListOrdered`                   |
| Settings                      | `SettingsIcon`                                    | `Settings2`              | `Settings`, `Cog`, `Wrench`                    |
| Dashboard                     | `DashboardIcon`                                   | `LayoutDashboard`        | `Gauge`, `BarChart3`                           |
| Calendar, date                | `CalendarIcon`                                    | `Calendar`               | `CalendarDays`                                 |
| Day log (the daily record)    | `DayLogIcon`                                      | `NotebookPen`            | `NotebookText`, `ClipboardList`                |
| Home                          | `HomeIcon`                                        | `Home`                   | `House`                                        |
| Open the menu                 | `MenuIcon`                                        | `Menu`                   | `AlignJustify`, `PanelLeft`                    |
| More places (the "More" tab)  | `MoreIcon`                                        | `Ellipsis`               | `EllipsisVertical`                             |
| Back to the top of the page   | `BackToTopIcon`                                   | `ArrowUpToLine`          | `CircleArrowUp`, `MoveUp`                      |
| Switch app                    | `AppSwitcherIcon`                                 | `LayoutGrid`             | `Grid`, `Grid3x3`                              |
| Download, export a file       | `DownloadIcon`                                    | `Download`               | `ArrowDownToLine`, `FileDown`                  |
| Upload, import a file         | `UploadIcon`                                      | `Upload`                 | `ArrowUpFromLine`, `FileUp`                    |
| Backup                        | `BackupIcon`                                      | `DatabaseBackup`         | `HardDriveDownload`                            |
| Sign out                      | `SignOutIcon`                                     | `LogOut`                 | `DoorOpen`, `Power`                            |
| Opens in a new tab            | `ExternalLinkIcon`                                | `ExternalLink`           | `ArrowUpRight`                                 |
| Loading                       | `LoadingIcon`                                     | `LoaderCircle`           | `Loader`, `Loader2`, `RefreshCw`               |
| Try again                     | `RetryIcon`                                       | `RotateCcw`              | `RotateCw`, `RefreshCcw`                       |
| AI assistant                  | `AssistantIcon`                                   | `Bot`                    | `Sparkles`, `MessageCircle`                    |
| Send a message                | `SendIcon`                                        | `Send`                   | `SendHorizontal`                               |
| Nothing here yet (empty)      | `EmptyIcon`                                       | `Inbox`                  | `PackageOpen`, `FolderOpen`                    |
| Something failed              | `ErrorIcon`                                       | `TriangleAlert`          | `AlertTriangle`, `CircleAlert`, `OctagonAlert` |
| No connection                 | `OfflineIcon`                                     | `WifiOff`                | `CloudOff`, `Unplug`                           |
| Page not found                | `NotFoundIcon`                                    | `FileQuestionMark`       | `FileQuestion`, `FileSearch`, `SearchX`        |
| No access, locked             | `LockedIcon`                                      | `Lock`                   | `LockKeyhole`, `ShieldAlert`, `Ban`            |
| Sign in, session ended        | `SignInIcon`                                      | `LogIn`                  | `KeyRound`, `DoorClosed`                       |
| Server failed or unavailable  | `ServerErrorIcon`                                 | `ServerCrash`            | `ServerOff`, `CloudAlert`                      |
| Time                          | `TimeIcon`                                        | `Clock`                  | `Clock3`, `Timer`                              |
| Light, dark, system mode      | `LightModeIcon`, `DarkModeIcon`, `SystemModeIcon` | `Sun`, `Moon`, `Monitor` | `SunMedium`, `MoonStar`, `Laptop`              |
| Selected dot in a radio group | `RadioDotIcon`                                    | `Circle`                 | `CircleDot`                                    |

A new meaning is added to `icons.ts` and to this table together, and to `ICON_MEANINGS` in `src/lib/icon-rules.mjs`; a test keeps the three in step.

## Size and stroke

| Name      | Size | Class    | Where                                                                              |
| --------- | ---- | -------- | ---------------------------------------------------------------------------------- |
| `inline`  | 16px | `size-4` | Inside text, buttons and form controls. `Button` sizes its icon to this by default |
| `menu`    | 20px | `size-5` | The main menu and other lists of destinations                                      |
| `feature` | 24px | `size-6` | An empty state, and the app icon in the top bar                                    |

- The sizes are `ICON_SIZE` in `icons.ts` (`ICON_SIZE.menu`), written as full class names so Tailwind finds them.
- The stroke width is the `lucide-react` default (2). Do not set `strokeWidth`.
- Two shapes are not icons and keep their own size: the check mark inside the 16px checkbox (14px) and the dot of a radio item (8px).
- An icon next to text is decorative: `aria-hidden`. An icon-only control gets its name from `aria-label`.

## Icon or emoji

Icons mark actions and navigation. Emoji (Fluent Emoji Flat, ADR-0001) are for content a person chooses or reads as a picture, for example a mood or a category the person picks. Do not use an emoji where an icon in the table exists, and do not use an icon where the person chose an emoji.

## Keeping apps on the map

`src/lib/icon-rules.mjs` exports `iconImportConfig()`, an ESLint config entry that reports a `lucide-react` import of any icon in the table or any alternate listed in "Not this". An app turns it on in its `eslint.config.mjs`:

```js
import { iconImportConfig } from './src/lib/icon-rules.mjs';

export default [...config, iconImportConfig()];
```

The message names the shared icon to import instead.

# Components in `src/components/ui/`

## AlertBanner

- Source: `src/components/ui/alert-banner.tsx`
- Size: height by content (py-3 + text); full width of parent (flex, no w-*)
- Padding / gap: `px-4 py-3` (16px / 12px), `gap-x-3 gap-y-2` (12px / 8px)
- Radius / border: `rounded-md border border-l-4 border-destructive/40 border-l-destructive`
- Text: `text-body-sm text-foreground` (14px)
- Icon size: none (no icon slot; `action` is a ReactNode)
- States: default `bg-destructive/10`; hover none; active none; focus none; disabled none; invalid n/a (always destructive); loading none; selected none. `role="alert"`.
- Differs from the spec:
  - Only a destructive look; the file comment says "failure or warning" (alert-banner.tsx:5) but there is no warning variant (Badge has one).

## Badge

- Source: `src/components/ui/badge.tsx` (also exports `badgeVariants`)
- Size: no fixed height; about 30px (line 20px + `py-1` + 2px border); `w-fit`, `whitespace-nowrap`
- Padding / gap: `px-2 py-1` (8px / 4px), `gap-1` (4px)
- Radius / border: `rounded-md border` (border-transparent except `outline`)
- Text: `text-caption font-medium` (14px)
- Icon size: `[&>svg]:size-3` (12px)
- States: default per variant: default `bg-primary text-primary-foreground`, secondary `bg-secondary text-secondary-foreground`, destructive `bg-destructive text-destructive-foreground`, success `bg-success text-success-foreground`, warning `bg-warning text-warning-foreground`, outline `text-foreground`. hover (only when `asChild` renders an `<a>`): `[a&]:hover:bg-primary/90`, secondary `/90`, destructive `/90`, outline `bg-accent text-accent-foreground`; success and warning none. active none. focus `focus-visible:border-ring ring-[3px] ring-ring`. disabled none. invalid none. loading none. selected none.
- Differs from the spec:
  - success and warning have no hover while the others do (badge.tsx:15-16).

## Button

- Source: `src/components/ui/button.tsx` (also exports `buttonVariants`)
- Size: default `h-10` 40px / touch `min-h-12` 48px; sm `h-10` 40px / touch `min-h-12` 48px; lg `h-12` 48px / 48px; icon `size-10` 40px / touch `size-12` 48px. Width by content (`shrink-0`, `whitespace-nowrap`); icon is square.
- Padding / gap: default `px-4 py-2` (16/8), with only an svg child `px-3` (12); sm `px-3` (12) also with only an svg child, `gap-2` (8, base); lg `px-6` (24), svg-only `px-4` (16); base `gap-2` (8)
- Radius / border: `rounded-md`; `outline` variant `border border-input`; no border otherwise
- Text: `text-body-sm font-medium` (14px)
- Icon size: `size-4` (16px) unless the svg sets its own `size-*`
- States: default per variant: default `bg-primary text-primary-foreground`, destructive `bg-destructive text-destructive-foreground`, outline `bg-background`, secondary `bg-secondary text-secondary-foreground`, ghost none, link `text-primary`. hover: default `bg-primary/90`, destructive `bg-destructive/90`, outline and ghost `bg-accent text-accent-foreground`, secondary `bg-secondary/80`, link `underline`. active none. focus `ring-[3px] ring-ring` (destructive `ring-destructive`, dark `/40`), `outline-none`. disabled `opacity-50 cursor-not-allowed`. aria-disabled `opacity-50 pointer-events-none`. invalid `border-destructive ring-destructive`. loading none (callers put a Spinner inside). selected none.
- Differs from the spec:
  - `aria-disabled:pointer-events-none` (button.tsx:11) removes the `cursor-not-allowed` look for the aria-disabled state that ConfirmDialog and NumberInput rely on; the guidelines say disabled controls show `cursor-not-allowed`.
  - `lg` has no `pointer-coarse:` rule, harmless because it is already 48px (button.tsx:26).

## Card

- Source: `src/components/ui/card.tsx` (parts: CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter)
- Size: Card height by content, full width (flex-col); parts have no size
- Padding / gap: Card `py-6` (24) with `gap-6` (24); CardHeader `px-6` (24), `gap-2` (8), `[.border-b]:pb-6` (24); CardContent `px-6`; CardFooter `px-6`, `[.border-t]:pt-6`; CardAction none (grid placement)
- Radius / border: `rounded-xl border` (14px), `shadow-sm`
- Text: Card `text-card-foreground`; CardTitle `text-title` (16px, 18px from md; renders `h3` by default, `asHeading` h2/h3/h4); CardDescription `text-body-sm text-muted-foreground`
- Icon size: none
- States: default `bg-card`; hover none; active none; focus none; disabled none; invalid none; loading none; selected none.
- Differs from the spec:
  - Card uses `rounded-xl` while Dialog, Drawer and Sheet use `rounded-lg` (dialog.tsx:62, drawer.tsx:40); likely intended (page card vs overlay) but undocumented.
  - CardDescription exists although the screen text rule removes card descriptions (docs/guidelines.md:36).

## Checkbox

- Source: `src/components/ui/checkbox.tsx`
- Size: 16px box (`size-4`) on pointer and touch; press area 44x44px only on touch via `pointer-coarse:after:-inset-[15px]` (14 + 30 = 44)
- Padding / gap: none
- Radius / border: `rounded-sm border border-input`, `shadow-xs`
- Text: none
- Icon size: check `size-3.5` (14px)
- States: default `dark:bg-foreground/5`; hover none; active none; focus `focus-visible:border-ring ring-[3px] ring-ring`; disabled `opacity-50 cursor-not-allowed`; invalid `aria-invalid:border-destructive` (no ring); loading none; selected (checked) `border-primary bg-primary text-primary-foreground` (dark `bg-primary`). Cursor `cursor-pointer`.
- Differs from the spec: none.

## Combobox

- Source: `src/components/ui/combobox.tsx`
- Size: the field is an Input (40px / touch 48px, full width, see Input); the list is `absolute inset-x-0` (field width), `max-h-72` (288px) scrolling; option rows `min-h-10` (40px) on pointer, `pointer-coarse:min-h-12` (48px) on touch
- Padding / gap: list `p-1` (4), `mt-1` (4); option `px-2 py-2` (8 / 8); group label `px-2 py-2`; empty message `px-3 py-2` (12 / 8)
- Radius / border: list `rounded-md border`, `shadow-md`; option `rounded-sm`; empty message `rounded-md border shadow-md`
- Text: field as Input (`text-body md:text-body-sm md:pointer-coarse:text-body`); option `text-body-sm` (14px); group label `text-caption font-medium text-muted-foreground`; empty message `text-body-sm text-muted-foreground`
- Icon size: none
- States: field = Input states. option default none, hover and keyboard-active `bg-accent text-accent-foreground` (hover sets active), active none, focus stays on the field (`aria-activedescendant`), disabled none (comes from the Input), invalid from Input, loading none, selected `aria-selected` on the active option only. Cursor `cursor-pointer` on options. List and empty message use `bg-popover text-popover-foreground`.
- Differs from the spec: none.

## ConfirmDialog

- Source: `src/components/ui/confirm-dialog.tsx`
- Size: a Dialog (see Dialog) with `showCloseButton={false}`; the two buttons are Button default (40px / touch 48px)
- Padding / gap: inherited from Dialog (`p-6`, `gap-4`, footer `gap-2`)
- Radius / border: inherited from Dialog
- Text: DialogTitle and DialogDescription (see Dialog); buttons `text-body-sm`
- Icon size: Spinner `sm` 16px inside the confirm button
- States: default Cancel `outline`, confirm `destructive` (or `default` when `destructive={false}`); hover, focus from Button; pending: both buttons `aria-disabled` (opacity-50, pointer-events-none), confirm `aria-busy` with Spinner; invalid none; selected none.
- Differs from the spec:
  - Pending look drops `cursor-not-allowed` (see Button, button.tsx:11).
  - Spinner label "Working" is fixed English text with no prop (confirm-dialog.tsx:93).

## DateField

- Source: `src/components/ui/date-field.tsx` (also exports TimeField, see below)
- Size: row = Input (40px / touch 48px, `flex-1`) + icon Button `size-10` (40px / touch `size-12` 48px), `gap-1` (4); width fills the parent unless `className` sets one. Popover day cell `size-10` (40px) / touch `size-12` (48px).
- Padding / gap: popover `p-3` (12); month header `mb-2` (8), `gap-2`; footer `mt-2`, Today / Clear are Button `sm`
- Radius / border: popover `rounded-md border`, `shadow-md`; day cell `rounded-md`
- Text: field as Input plus `md:pointer-coarse:text-base` (16px on touch at md and up); day cell `text-body-sm`; month title `text-body-sm font-semibold`; weekday heads `text-caption font-medium text-muted-foreground`
- Icon size: Calendar 16px (Button default), chevrons 16px
- States: day cell default none; hover `bg-accent`; focus `ring-[3px] ring-ring`; disabled (outside min/max) `opacity-50 pointer-events-none`; selected `group-aria-selected:bg-primary text-primary-foreground`; today `font-semibold underline` (`aria-[current=date]`); days of other months `text-muted-foreground`. Field states from Input; trigger Button disabled when the field is disabled or readOnly. Popover `bg-popover text-popover-foreground`.
- Differs from the spec: none.

## TimeField

- Source: `src/components/ui/date-field.tsx`
- Size: same row as DateField; hour grid `grid-cols-6 gap-1`: cells 40px (touch 48px), so 6 x 40 + 5 x 4 = 260px (touch 308px); 24 hour cells and 12 minute cells (5-minute steps)
- Padding / gap: popover `p-3`; groups `gap-3` (12); group label `mb-1` (4); grid `gap-1` (4)
- Radius / border: as DateField
- Text: cells `text-body-sm`; group labels `text-caption font-medium text-muted-foreground`
- Icon size: Clock 16px
- States: cell hover `bg-accent`; focus `ring-[3px] ring-ring`; selected (`aria-pressed`) `bg-primary text-primary-foreground`; disabled `opacity-50` (inherited cell class); others as DateField.
- Differs from the spec: none.

## DateStepper

- Source: `src/components/ui/date-stepper.tsx` (also exports RangeSummary, see below)
- Size: row of optional ghost icon Buttons (`size-10` 40px / touch `size-12` 48px) around a DateField with `w-52` (208px)
- Padding / gap: `gap-1` (4)
- Radius / border: inherited from Button and DateField
- Text: inherited from DateField
- Icon size: chevrons 16px (Button default), `text-muted-foreground`
- States: arrows Button ghost: hover `bg-accent text-accent-foreground`, focus `ring-[3px] ring-ring`, disabled `opacity-50`; field states from DateField; draft (half typed) text kept until blur.
- Differs from the spec: none.

## RangeSummary

- Source: `src/components/ui/date-stepper.tsx`
- Size: a `<p>` by content, full width
- Padding / gap: `mt-4 mb-4` (16 / 16); note `ml-2` (8)
- Radius / border: none
- Text: `text-meta text-foreground` (12px); note `text-muted-foreground`
- Icon size: none
- States: none
- Differs from the spec: none.

## Dialog

- Source: `src/components/ui/dialog.tsx` (parts: DialogTrigger, DialogClose, DialogOverlay, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription)
- Size: DialogContent `w-full max-w-[calc(100%-2rem)]`, from 640px `sm:max-w-lg` (512px), `max-h-[calc(100dvh-2rem)]` scrolling, centred. `layout`: `center` (default) keeps the box below 640px, `sheet` sticks it to the bottom (`max-sm:bottom-[var(--keyboard-inset,0px)] max-w-none`), `full` fills the screen (`max-sm:h-[calc(100dvh-var(--keyboard-inset,0px))]`). Close button `size-8` (32px) / touch `size-11` (44px).
- Padding / gap: content `p-6` (24), `gap-4` (16); header `gap-2` (8); footer `gap-2` (8), `flex-col-reverse`, from sm `flex-row justify-end`; close button `top-3 right-3` (12)
- Radius / border: content `rounded-lg border` (10px; `sheet` `max-sm:rounded-b-none`, `full` `rounded-none border-0`), `shadow-lg`; close button `rounded-sm`
- Text: DialogTitle `text-title` (16px, 18px from md); DialogDescription `text-body-sm text-muted-foreground`; header `text-center sm:text-left`; close label `sr-only` "Close"
- Icon size: close X `[&_svg]:size-4` (16px)
- States: content `bg-background`; overlay `bg-overlay`; open/closed fade and zoom animations (off with `motion-reduce:animate-none!`); close button default `opacity-70`, hover `opacity-100`, focus `ring-[3px] ring-ring`, disabled none; invalid none; loading none; selected none.
- Differs from the spec: none.

## Drawer

- Source: `src/components/ui/drawer.tsx` (parts: DrawerTrigger, DrawerClose, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription)
- Size: bottom panel `inset-x-0 bottom-0`, full width, `max-h-[80dvh]`, `mt-24` (96px); grab handle `h-2 w-24` (8 x 96px); close button `size-10` (40px) / touch `size-12` (48px)
- Padding / gap: handle `mt-4` (16); header `p-4` (16), `gap-2` (8); footer `p-4`, `gap-2` (8), `mt-auto`; content `pb-[env(safe-area-inset-bottom)]`; close `top-3 right-3`
- Radius / border: `rounded-t-lg border-t` (10px top); handle `rounded-full`; close `rounded-sm`
- Text: DrawerTitle `font-semibold text-foreground` (no size); DrawerDescription `text-body-sm text-muted-foreground`; header `text-center sm:text-left`
- Icon size: close X 16px
- States: content `bg-background`; handle `bg-muted`; overlay `bg-overlay`; close default `opacity-70`, hover `opacity-100`, focus `ring-[3px] ring-ring`; others none.
- Differs from the spec:
  - Radius `rounded-t-lg` consistent with Dialog; footer is always `flex-col` while DialogFooter goes `sm:flex-row` (drawer.tsx:66 vs dialog.tsx:92).

## DropdownMenu

- Source: `src/components/ui/dropdown-menu.tsx` (parts: DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuLabel, DropdownMenuSeparator)
- Size: content `min-w-[8rem]` (128px), `max-h` = available height, scrolling; item `min-h-10` (40px), `pointer-coarse:min-h-12` (48px) on touch; separator `h-px`
- Padding / gap: content `p-1` (4), `sideOffset` 4; item `px-2 py-2` (8 / 8), `gap-2` (8); checkbox and radio items `pl-8` (32), indicator `left-2` in a `size-3.5` box; label `px-2 py-2`; separator `-mx-1 my-1`
- Radius / border: content `rounded-md border`, `shadow-md`; item `rounded-sm`
- Text: item `text-body-sm`; label `text-caption font-medium text-muted-foreground`
- Icon size: item svg `size-4` (16px); check `size-4`; radio dot `size-2` (8px)
- States: content `bg-popover text-popover-foreground`; item default none; hover/focus `focus:bg-accent focus:text-accent-foreground`; destructive item `text-destructive`, `focus:bg-destructive/10`; disabled `opacity-50 pointer-events-none`; selected (checkbox/radio) shows the indicator; invalid none; loading none. Items `cursor-pointer`.
- Differs from the spec:
  - Disabled item has `pointer-events-none` only, no `cursor-not-allowed` (dropdown-menu.tsx:42).
  - DropdownMenuTrigger has no styling of its own; the caller supplies a Button (dropdown-menu.tsx:13).

## ErrorState

- Source: `src/components/error-screens/error-screens.tsx` (built on `ui/empty-state.tsx`)
- Size, padding, radius, text: inherited from `EmptyState` (`px-6 py-10`, `gap-3`, `rounded-xl border border-dashed`, title `text-body font-semibold`)
- Icon size: `ErrorIcon` `[&_svg]:size-6` (24px) in the `size-12` circle, decorative
- Text: title default "Something went wrong"; no description
- States: static; announced at once (`role="alert"`); retry is `RetryButton` (stays focusable while pending); the next-step button is an outline `Button` (40 / 48px, focus ring, hover `bg-accent`)
- Differs from the spec: none.

## OfflineState

- Source: `src/components/error-screens/error-screens.tsx` (built on `ui/empty-state.tsx`)
- Size, padding, radius, text: inherited from `EmptyState` (`px-6 py-10`, `gap-3`, `rounded-xl border border-dashed`, title `text-body font-semibold`)
- Icon size: `OfflineIcon` `[&_svg]:size-6` (24px) in the `size-12` circle, decorative
- Text: title "You are offline"; no description
- States: static; announced politely (`role="status"`); retry is `RetryButton`; the next-step button is an outline `Button` (40 / 48px, focus ring, hover `bg-accent`)
- Differs from the spec: none.

## NotFoundPage

- Source: `src/components/error-screens/error-screens.tsx` (built on `ui/empty-state.tsx`)
- Size, padding, radius, text: inherited from `EmptyState` (`px-6 py-10`, `gap-3`, `rounded-xl border border-dashed`, title `text-body font-semibold`)
- Icon size: `NotFoundIcon` `[&_svg]:size-6` (24px) in the `size-12` circle, decorative
- Text: title "Page not found"; no description
- States: static; announced politely (`role="status"`); the home link is an outline `Button asChild` around an `a`; the next-step button is an outline `Button` (40 / 48px, focus ring, hover `bg-accent`)
- Differs from the spec: none.

## PermissionDenied

- Source: `src/components/error-screens/error-screens.tsx` (built on `ui/empty-state.tsx`)
- Size, padding, radius, text: inherited from `EmptyState` (`px-6 py-10`, `gap-3`, `rounded-xl border border-dashed`, title `text-body font-semibold`)
- Icon size: `LockedIcon` `[&_svg]:size-6` (24px) in the `size-12` circle, decorative
- Text: title "You do not have access"; no description
- States: static; announced politely (`role="status"`); one back button or a custom `action`; the next-step button is an outline `Button` (40 / 48px, focus ring, hover `bg-accent`)

## SessionExpired

- Source: `src/components/error-screens/error-screens.tsx` (built on `ui/empty-state.tsx`, #312)
- Size, padding, radius, text: inherited from `EmptyState` (`px-6 py-10`, `gap-3`, `rounded-xl border border-dashed`, title `text-body font-semibold`)
- Icon size: `SignInIcon` `[&_svg]:size-6` (24px) in the `size-12` circle, decorative
- Text: title "Your session has ended"; action "Sign in again"; no description
- States: static; announced politely (`role="status"`); the action is a link (`signInHref`) or an outline `Button` (`onSignIn`, default reload), 40 / 48px, focus ring, hover `bg-accent`
- Differs from the spec: none.

## ServerError

- Source: `src/components/error-screens/error-screens.tsx` (built on `ui/empty-state.tsx`, #312)
- Size, padding, radius, text: inherited from `EmptyState` (`px-6 py-10`, `gap-3`, `rounded-xl border border-dashed`, title `text-body font-semibold`)
- Icon size: `ServerErrorIcon` `[&_svg]:size-6` (24px) in the `size-12` circle, decorative
- Text: title "The server is not available"; no description
- States: static; announced at once (`role="alert"`); retry is `RetryButton` (stays focusable while pending)
- Differs from the spec: none.

## RequestErrorScreen

- Source: `src/components/error-screens/error-screens.tsx` (helper: `error-situation.ts` with `errorSituation` and `ErrorSituation`; `lib/use-online.ts`, #312)
- Size, padding, radius, text, icon: those of the screen it picks
- Picks: offline device `OfflineState`; 404 `NotFoundPage`; 403 `PermissionDenied`; 401 `SessionExpired`; 5xx, timeout or unreachable server `ServerError`; anything else `ErrorState` with the given `title`
- States: the picked screen's; while offline it calls `onRetry` once when the connection returns
- Differs from the spec: none.

## AppErrorBoundary

- Source: `src/components/error-screens/error-screens.tsx` (#312); `AppShell` wraps its page content in it with the path as `resetKey`
- Size, padding, radius, text, icon: `ErrorState` ("Something went wrong")
- States: children, or after a render error the error screen with "Reload page" (`RetryButton`, reloads the page); a new `resetKey` renders the children again; `onError` receives the error
- Differs from the spec: none.

## NoResults

- Source: `src/components/empty-states/empty-states.tsx` (built on `ui/empty-state.tsx`)
- Size, padding, radius, text: inherited from `EmptyState` (`px-6 py-10`, `gap-3`, `rounded-xl border border-dashed`, title `text-body font-semibold`)
- Icon size: `SearchIcon` `[&_svg]:size-6` (24px) in the `size-12` circle, decorative
- Text: title "No results for “words”" or "No results"; no description
- States: static; the Clear search button is an outline `Button` (40 / 48px, focus ring, hover `bg-accent`); announced with `role="status"`
- Differs from the spec: none.

## NoFilterResults

- Source: `src/components/empty-states/empty-states.tsx` (built on `ui/empty-state.tsx`)
- Size, padding, radius, text: inherited from `EmptyState` (`px-6 py-10`, `gap-3`, `rounded-xl border border-dashed`, title `text-body font-semibold`)
- Icon size: `FilterIcon` `[&_svg]:size-6` (24px) in the `size-12` circle, decorative
- Text: title "No {subject} match these filters"; no description
- States: static; the Reset filters button is an outline `Button` (40 / 48px, focus ring, hover `bg-accent`); announced with `role="status"`
- Differs from the spec: none.

## EmptiedState

- Source: `src/components/empty-states/empty-states.tsx` (built on `ui/empty-state.tsx`)
- Size, padding, radius, text: inherited from `EmptyState` (`px-6 py-10`, `gap-3`, `rounded-xl border border-dashed`, title `text-body font-semibold`)
- Icon size: `EmptyIcon` `[&_svg]:size-6` (24px) in the `size-12` circle, decorative
- Text: title "All {subject} removed"; no description
- States: static; the Undo button is an outline `Button` (40 / 48px, focus ring, hover `bg-accent`); announced with `role="status"`
- Differs from the spec: none.

## EmptyState

- Source: `src/components/ui/empty-state.tsx`
- Size: `<section>` by content, full width; icon circle `size-12` (48px)
- Padding / gap: `px-6 py-10` (24 / 40), `gap-3` (12); action wrapper `mt-2` (8); description `max-w-sm` (384px)
- Radius / border: `rounded-xl border border-dashed` (14px)
- Text: title `text-body font-semibold` (16px, `h2` default, `headingLevel` h2/h3/h4); description `text-body-sm text-muted-foreground`
- Icon size: `[&_svg]:size-6` (24px) in a `rounded-full bg-muted text-muted-foreground` circle
- States: none (static)
- Differs from the spec:
  - `description` is an explanatory text slot that the screen text rule asks to remove (docs/guidelines.md:36 names PageHeader and card descriptions; empty-state.tsx:36).

## ErrorSummary

- Source: `src/components/form-errors/error-summary.tsx` (field logic in `use-inline-validation.ts`)
- Size: width fills; height by content; each link line `min-h-10` (40px), `pointer-coarse:min-h-12` (48px)
- Padding / gap: `px-4 py-3`; list `mt-1`
- Radius / border: `rounded-md border border-l-4 border-destructive/40 border-l-destructive bg-destructive/10` (as `AlertBanner`)
- Text: `text-body-sm` in the foreground colour (destructive text on its tint is under the 4.5:1 AA minimum); heading `font-semibold` (`h2` default, `headingLevel` h2/h3/h4); links underlined
- Icon size: none
- States: not shown without errors; takes keyboard focus when it appears and when `focusKey` changes (`tabIndex=-1`, focus ring `ring-[3px] ring-ring`); link focus ring; hover none
- Differs from the spec: none.

## FieldError

- Source: `src/components/ui/field.tsx`
- Size: `block`, by content; renders nothing without children
- Padding / gap: none
- Radius / border: none
- Text: `text-caption font-semibold text-destructive` (14px)
- Icon size: none
- States: default `text-destructive`; others none
- Differs from the spec: none.

## Input

- Source: `src/components/ui/input.tsx`
- Size: `h-10` (40px) / touch `min-h-12` (48px); `w-full min-w-0`
- Padding / gap: `px-3` (12) from fieldClasses, `py-1` (4); file button `file:h-7` (28px)
- Radius / border: `rounded-md border border-input` (8px), `shadow-xs`
- Text: `text-base` (16px) below md, `md:text-body-sm` (14px) from md; file button `file:text-body-sm file:font-medium`
- Icon size: none
- States: see fieldClasses (default `bg-transparent`, dark `bg-foreground/5`; hover none; active none; focus `border-ring ring-[3px] ring-ring`; disabled `opacity-50 cursor-not-allowed`; invalid `border-destructive ring-destructive`; loading none; selected `selection:bg-primary selection:text-primary-foreground`)
- Differs from the spec: none.

## Label

- Source: `src/components/ui/label.tsx`
- Size: by content, `flex items-center`; `leading-none`
- Padding / gap: `gap-2` (8)
- Radius / border: none
- Text: `text-body-sm leading-none font-medium` (14px)
- Icon size: none
- States: disabled (peer or group disabled) `opacity-50`, `peer-disabled:cursor-not-allowed`; others none
- Differs from the spec:
  - A clickable label (for a control) has no `cursor-pointer` (label.tsx:11); minor, since it only forwards a click.
  - `leading-none` overrides the token line height (label.tsx:11).

## Notice

- Source: `src/components/ui/notice.tsx`
- Size: by content; two always-mounted `<p>` live regions (`role="status"`, `role="alert"`)
- Padding / gap: none
- Radius / border: none
- Text: `text-body-sm` (14px)
- Icon size: none
- States: status `text-muted-foreground`; error `text-destructive`; others none
- Differs from the spec: none.

## NumberInput

- Source: `src/components/ui/number-input.tsx` (also exports NumberValueInput, same visuals)
- Size: row of Button outline icon (`size-10` 40px / touch `size-12` 48px) + Input (`h-10` / touch `min-h-12`, `flex-1`) + icon Button; fills the parent width
- Padding / gap: `gap-1` (4); input `text-center`
- Radius / border: from Button outline and Input (`rounded-md border border-input`)
- Text: Input (`text-base md:text-body-sm`)
- Icon size: Minus and Plus 16px (Button default)
- States: from Button and Input; at a limit the button gets `aria-disabled` with `aria-disabled:cursor-not-allowed aria-disabled:opacity-50`; disabled or readOnly disables both buttons; others none.
- Differs from the spec:
  - `aria-disabled:cursor-not-allowed` never shows because Button sets `aria-disabled:pointer-events-none` (number-input.tsx:41 vs button.tsx:11).

## PageHeader

- Source: `src/components/ui/page-header.tsx`
- Size: full width block; back link `min-h-11` (44px) / touch `pointer-coarse:min-h-12` (48px); actions by content
- Padding / gap: root `gap-4` (16); text column `gap-2` (8); back link `-ml-2 px-2` (8), `gap-1` (4); actions `gap-2`; below md stacked (`flex-col items-start`), from md `md:flex-row md:items-center md:justify-between`
- Radius / border: back link `rounded-md`
- Text: `h1` (token h1: 24px, 30px from md, via tailwind.css base) ; eyebrow `text-caption font-semibold tracking-widest uppercase text-muted-foreground`; description `text-body text-muted-foreground`; back link `text-body-sm text-muted-foreground`
- Icon size: back arrow `size-4` (16px)
- States: back link default `text-muted-foreground`; hover `text-foreground underline`; focus `ring-[3px] ring-ring`; others none. Cursor `cursor-pointer`. Sets the browser tab title from `title` (`usePageTitle`, #323) unless `tabTitle={false}`.
- Differs from the spec:
  - `description` is the kind of explanatory text the screen text rule removes (docs/guidelines.md:36; page-header.tsx:50).
  - Back link is 44px on a pointer screen, above 40px; fine. It is a router `Link` styled by hand, not a Button (page-header.tsx:40).

## SegmentedControl

- Source: `src/components/ui/segmented-control.tsx`
- Size: group `inline-flex max-w-full flex-wrap`; item `min-h-10` (40px) on pointer, `pointer-coarse:min-h-12` (48px) on touch; group height 48px on pointer (40 + 2 x 4 padding); width by content
- Padding / gap: group `p-1` (4), `gap-1` (4); item `px-3` (12)
- Radius / border: group `rounded-md` (8px); item `rounded-sm` (6px); no border
- Text: `text-body-sm` (14px), `text-foreground/70`
- Icon size: none
- States: group `bg-muted`; item default `text-foreground/70`; hover `text-foreground`; active none; focus `ring-[3px] ring-ring`; disabled none; invalid none; loading none; selected (`data-[state=on]`) `bg-card font-medium text-foreground`. Cursor `cursor-pointer`. Clicking the selected item keeps it and calls `onReselect`.
- Differs from the spec: none.

## Select

- Source: `src/components/ui/select.tsx` (parts: SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, SelectItem, SelectSeparator)
- Size: trigger `data-[size=default]:h-10` (40px) / `data-[size=sm]:h-10` (40px), both `pointer-coarse:min-h-12` (48px), `w-fit`; item `min-h-10` (40px) on pointer, `pointer-coarse:min-h-12` (48px); content `min-w-[8rem]` (128px), at least the trigger width in popper mode
- Padding / gap: trigger `px-3 py-2` (12 / 8), `gap-2` (8); content viewport `p-1` (4); item `py-2 pr-8 pl-2`, `gap-2`; label `px-2 py-2`; separator `-mx-1 my-1`, `h-px`
- Radius / border: trigger `rounded-md border border-input`, `shadow-xs`; content `rounded-md border`, `shadow-md`; item `rounded-sm`
- Text: trigger, item `text-body-sm` (14px); label `text-caption text-muted-foreground`
- Icon size: trigger chevron `size-4` `opacity-50`; item check `size-4`; scroll buttons `size-4`
- States: trigger default `bg-transparent`, dark `bg-foreground/5`; hover dark `bg-foreground/8` only; focus `border-ring ring-[3px] ring-ring`; disabled `opacity-50 cursor-not-allowed`; invalid `border-destructive` (no ring); placeholder `text-muted-foreground`; item hover/focus `bg-accent text-accent-foreground`; item disabled `opacity-50 pointer-events-none`; selected item shows the check. Cursor `cursor-pointer` on trigger and items.
- Differs from the spec:
  - Trigger is `w-fit` while Input and NativeSelect are `w-full` (select.tsx:30).
  - Scroll buttons use `cursor-default` (select.tsx:62, 74), expected for hover scroll.

## NativeSelect

- Source: `src/components/ui/native-select.tsx`
- Size: `h-10` (40px) / touch `min-h-12` (48px); wrapper `relative w-full`
- Padding / gap: `px-3` (fieldClasses), `py-1`, `pr-9` (36) for the chevron
- Radius / border: `rounded-md border border-input`, `shadow-xs`
- Text: `text-base` (16px) below md, `md:text-body-sm` from md; options `bg-popover text-popover-foreground`
- Icon size: chevron `size-4` (16px) at `right-3`, `text-muted-foreground`
- States: fieldClasses states plus `cursor-pointer`; selected none
- Differs from the spec: `md:text-body-sm` with no `pointer-coarse:text-base` (see Input).

## Sheet

- Source: `src/components/ui/sheet.tsx` (parts: SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription)
- Size: left/right `h-full w-3/4`, from sm `sm:max-w-sm` (384px); top/bottom `h-auto` full width; close button `size-10` (40px) / touch `size-12` (48px)
- Padding / gap: content `gap-4` (16), safe-area padding top/bottom; header `p-4` (16), `gap-2` (8); footer `p-4`, `gap-2`, `mt-auto`; close `right-3`, `top-3` (bottom side) or `top-[calc(env(safe-area-inset-top)+0.75rem)]`
- Radius / border: no radius; `border-l` / `border-r` / `border-b` / `border-t` by side; `shadow-lg`; close `rounded-sm`
- Text: SheetTitle `font-semibold text-foreground` (no size); SheetDescription `text-body-sm text-muted-foreground`
- Icon size: close X 16px
- States: content `bg-background`; overlay `bg-overlay`; slide animations 300ms close / 500ms open (off with `motion-reduce:animate-none!`); close default `opacity-70`, hover `opacity-100`, focus `ring-[3px] ring-ring`; others none.
- Differs from the spec: none.

## Skeleton

- Source: `src/components/ui/skeleton.tsx` (parts: SkeletonText, SkeletonCard, SkeletonList)
- Size: Skeleton sized by the caller; SkeletonText lines `h-4` (16px), last line `w-3/5`; SkeletonCard title `h-5 w-2/5` (20px) plus 2 text lines; SkeletonList rows with `size-10` (40px) circle, lines `h-4 w-1/2` and `h-3 w-1/3` (12px)
- Padding / gap: SkeletonText `gap-2` (8); SkeletonCard `p-6` (24), `gap-4` (16); SkeletonList `gap-4`, row `gap-3` (12), text column `gap-2`
- Radius / border: Skeleton `rounded-md`; SkeletonCard `rounded-xl border` (same as Card); avatar `rounded-full`
- Text: none
- Icon size: none
- States: default `bg-accent animate-pulse` (off with `motion-reduce:animate-none`), `aria-hidden`; others none
- Differs from the spec: none.

## Toaster

- Source: `src/components/ui/sonner.tsx` (also re-exports `toast` from sonner)
- Size: set by the sonner package; not set in this file
- Padding / gap: not set in this file
- Radius / border: not set in this file; border color `var(--border)`
- Text: not set in this file (sonner default, not checked against the type scale)
- Icon size: not set in this file
- States: colors via `--normal-bg: var(--popover)`, `--normal-text: var(--popover-foreground)`, `--normal-border: var(--border)`; theme follows `<html class>` (dark, light, else system); `position="top-center"`, `containerAriaLabel="Notifications"`, `zIndex: var(--z-toast)`; others none.
- Differs from the spec:
  - Font size, radius, padding and close/action button sizes come from the sonner package and are not controlled or verified here (sonner.tsx:20-34); needs a check against the 12px floor and the 40px/48px control rule.

## Spinner

- Source: `src/components/ui/spinner.tsx` (also exports `spinnerVariants`)
- Size: `sm` `size-4` (16px), `md` `size-6` (24px, default), `lg` `size-8` (32px)
- Padding / gap: none
- Radius / border: none
- Text: none (`aria-label` "Loading" by default, `role="status"`)
- Icon size: same as Size (Loader2Icon)
- States: `animate-spin` (off with `motion-reduce:animate-none`); color inherits `currentColor`; others none
- Differs from the spec: none.

## StatCard

- Source: `src/components/ui/stat-card.tsx`
- Size: a Card (full width of its grid cell), height by content
- Padding / gap: `p-4` (16), from xl `xl:p-5` (20), `gap-3` (12); icon box `p-2` (8); unit `ml-2` (8); label row `gap-2`
- Radius / border: Card `rounded-xl border` (14px), `shadow-none`; icon box `rounded-md` (8px)
- Text: label `text-caption text-muted-foreground`; value `text-stat` (24px, 30px from md); unit `text-caption tracking-normal text-muted-foreground`; foot `text-meta text-muted-foreground`
- Icon size: not set (caller passes the icon; no size class on the wrapper)
- States: none (static); icon box `bg-muted text-foreground`
- Differs from the spec:
  - Icon size is not constrained (stat-card.tsx:23); Skeleton, EmptyState and Button fix their icon sizes.

## Switch

- Source: `src/components/ui/switch.tsx`
- Size: track `h-5 w-9` (20 x 36px) on pointer and touch; press area 62 x 46px on every screen via `after:-inset-3.5`
- Padding / gap: none; thumb `size-4` (16px), offset `translate-x-0.5` (2px) unchecked, `translate-x-4` (16px) checked
- Radius / border: `rounded-full border border-transparent`
- Text: none
- Icon size: thumb 16px (no icon)
- States: unchecked `bg-muted-foreground`; checked `bg-primary`; thumb `bg-background`; hover none; active none; focus `ring-[3px] ring-ring`; disabled `opacity-50 cursor-not-allowed`; invalid none; loading none. Cursor `cursor-pointer`.
- Differs from the spec: none.

## Textarea

- Source: `src/components/ui/textarea.tsx`
- Size: `min-h-20` (80px) / touch `pointer-coarse:min-h-24` (96px), `field-sizing-content` (grows with text); `w-full`
- Padding / gap: `px-3 py-2` (12 / 8); with `limit` the wrapper is `grid gap-2` (8) with the counter below
- Radius / border: `rounded-md border border-input`, `shadow-xs`
- Text: `text-base md:text-body-sm` (fieldClasses); counter `text-caption text-muted-foreground`, over the limit `font-medium text-destructive` with " · N over the limit"
- Icon size: none
- States: fieldClasses states; over the limit `aria-invalid` is set (`border-destructive ring-destructive`); loading none; selected none.
- Differs from the spec: `md:text-body-sm` with no `pointer-coarse:text-base` (see Input).

# Feature components

## BackupSection

- Source: `src/components/backup-section/backup-section.tsx`
- Size: Buttons Button default 40 / 48 (outline); FileField `min-h-10` 40 / `min-h-12` 48; width: content width, buttons wrap (`flex flex-wrap`)
- Padding / gap: section `gap-3` (12px); button row `gap-2` (8px)
- Radius / border: Buttons `rounded-md` + `border-input` (outline)
- Text: h2 title (global h2: 20px, 24px from md, no class); description `text-body-sm text-muted-foreground`; status `text-body-sm text-muted-foreground`; error `text-body-sm font-semibold text-destructive`
- Icon size: none
- States: default outline; hover `bg-accent` (inherited); focus ring (inherited); disabled/busy while exporting `aria-disabled` -> `opacity-50 pointer-events-none` (backup-section.tsx:93); invalid: error text in `role="alert"` `text-destructive`; loading: none (no spinner; export is `aria-disabled` only); selected: none
- Differs from the spec:
  - Export button uses the plain `Button`, while the busy pattern exists in `BusyButton` (busy-button.tsx) with a Spinner; no loading indicator here (backup-section.tsx:90-97).
  - `<h2 id="backup-section-title">` is a fixed id, so two BackupSections on one page would duplicate ids (backup-section.tsx:84,87).

## BusyButton

- Source: `src/components/busy-button/busy-button.tsx` (helper hook: busy-button/use-busy.ts)
- Size: inherits Button: default 40 / 48, sm 36 / 48, icon 40 / 48, lg `h-12` 48; width by content
- Padding / gap: inherited from Button (`px-4`, `gap-2`)
- Radius / border: inherited (`rounded-md`)
- Text: inherited (`text-body-sm font-medium`)
- Icon size: Spinner `size="sm"` = `size-4` 16px (busy-button.tsx:33)
- States: default per variant; hover per variant; focus ring `ring-ring`; disabled inherited; loading `aria-busy`, `aria-disabled` -> `opacity-50 pointer-events-none`, Spinner shown, click ignored; invalid `aria-invalid:border-destructive`; selected none
- Differs from the spec: none.

## BarChart

- Source: `src/components/chart/chart.tsx` (shares ChartFrame, Plot, ChartTable, helpers in chart-data.ts)
- Use: compare values across labels; several `series` sit side by side in each column. `min` and `max` fix the axis; a `band` shades a range; a point `status` colours its bar and its `note` goes into the tooltip and the table.
- Size: plot `h-44` 176px; width fills container; each column `flex-1 min-w-0`
- Padding / gap: figure `gap-2` (8px); 4px beside and between bars, less when many points make a column narrow, so a bar is never under 1px (#357); label row `mt-1`
- Radius / border: bar `rounded-t-sm`; axis `border-b border-l border-border`
- Text: caption `text-body-sm font-medium`; axis ticks, labels, legend and tooltip `text-meta` (12px); empty text `text-body-sm text-muted-foreground`
- Icon size: none
- States: default; pointer hover or touch shows the tooltip with the label and every series value (`aria-hidden`; the data is in the `sr-only` ChartTable, or in a visible disclosure with `showTable`)
- Differs from the spec: none (12px floor holds via text-meta). Series differ by colour, dash and marker shape. Note: the `Label` header text in ChartTable is English.

## StackedBarChart

- Source: `src/components/chart/chart.tsx`
- Use: parts of a total per label; the axis is sized to the totals; the tooltip adds the total. Values must not be negative.
- Size, text, states: as BarChart; segments are `w-full` up to `max-w-16`
- Differs from the spec: none.

## LineChart

- Source: `src/components/chart/chart.tsx`
- Use: change over time; several series, a gap (`value: null`) breaks the line, `min`/`max` fix the axis (for example 0 to 100 for a percentage), `band` shades a reference range, `status` colours a marker.
- Size: plot `h-44` 176px; the value axis is its own grid column, so labels stay aligned to the plot
- Padding / gap: figure `gap-2`; grid `gap-x-2`; label row `mt-1`
- Radius / border: plot `border-b border-l border-border`; markers `size-2.5` (10px) with a per-series shape; line `strokeWidth 2`, dash per series
- Text: as BarChart
- States: as BarChart
- Differs from the spec: markers are not keyboard reachable; acceptable because the table carries the data.

## AreaChart

- Source: `src/components/chart/chart.tsx`
- Use: a LineChart with the area under each line tinted; for a total over time (net worth). Same props and states as LineChart.
- Differs from the spec: none.

## ChartTable

- Source: `src/components/chart/chart.tsx`
- Size: content size; no height rule (data table, not a control)
- Padding / gap: none set (browser default cell padding); `pr-4` (16px) on label cells
- Radius / border: none
- Text: `text-body-sm` (14px); caption `text-left text-muted-foreground`; headers `font-medium`, row headers `font-normal`
- Icon size: none
- States: none
- Differs from the spec: no cell padding classes, unlike `Table` (`px-3 py-2`, table/table.tsx:80-84); used `sr-only` inside charts, visible inside ChartBoundary (chart.tsx:210).

## ChartBoundary

- Source: `src/components/chart/chart.tsx` (class component)
- Size: width fills container; retry Button default 40 / 48 (outline)
- Padding / gap: `gap-3` (12px)
- Radius / border: none
- Text: message `text-body-sm`
- Icon size: none
- States: default renders children; failed renders `role="alert"` message, Try again button, optional table
- Differs from the spec: none.

## ConfirmDelete

- Source: `src/components/confirm-delete/confirm-delete.tsx`
- Size: all visual values come from `ui/confirm-dialog.tsx` (Dialog: `p-6`, `gap-4`, `rounded-lg`, `sm:max-w-lg`; buttons Button default 40 / 48)
- Padding / gap: inherited from ConfirmDialog / Dialog (`ui/dialog.tsx:62`; footer `gap-2`)
- Radius / border: inherited (`rounded-lg border`)
- Text: inherited (title via DialogTitle; confirm label default "Delete")
- Icon size: Dialog close button `size-10` 40px, touch `size-12` 48px (ui/dialog.tsx:73, inherited)
- States: closed when `item === null`; open otherwise; confirm failing keeps the dialog open (inherited)
- Differs from the spec: none.

## TypeToConfirm

- Source: `src/components/type-to-confirm/type-to-confirm.tsx`
- Use: a large action that cannot be undone (delete an account or every record). The person types the name first; the destructive button stays inert (`aria-disabled`) until the text matches `expected` exactly (case matters, spaces at either end do not). Enter in the field confirms once it matches. Use ConfirmDelete for smaller deletes, and prefer a trash with restore where the action can be undone.
- Size: Dialog (`sm:max-w-lg`), field and buttons are the Input and Button defaults (40 / 48)
- Padding / gap: form `gap-4`, label and field `gap-2`; footer `gap-2` (inherited)
- Radius / border: inherited from Dialog and Input
- Text: label `text-body-sm`, the expected text bold
- Icon size: Spinner `sm` while the action runs
- States: busy while `onConfirm` runs (dialog closes on resolve, stays open on reject); the typed text clears when the dialog closes; autocomplete, capitalisation and spell check are off
- Differs from the spec: none.

## UnsavedChangesDialog (with useUnsavedChanges)

- Source: `src/components/unsaved-changes/unsaved-changes-dialog.tsx`, `use-unsaved-changes.ts`
- Use: leave guard for a form with edits. While `dirty`, closing the tab or reloading shows the browser prompt, and `guard(leave)` opens the dialog instead of running `leave`. Keep editing comes first and has focus; Escape and a click outside keep editing. With `onSave` the dialog also offers Save. With `navigate` it also asks on in-app link clicks and on Back; without it, wrap the navigation in `guard`.
- Size: Dialog, no close button; buttons Button default (40 / 48)
- Padding / gap: inherited from Dialog; footer `gap-2`
- Radius / border: inherited
- Text: title only, no description
- Icon size: Spinner `sm` on Save while it runs
- States: Save is busy while `onSave` runs and the dialog stays open when it rejects; focus returns to the control that tried to leave
- Differs from the spec: none.

## InlineEdit

- Source: `src/components/inline-edit/inline-edit.tsx`
- Use: one simple field edited in place and saved without a Save button. The value reads as text on a button named "Edit <label>"; pressing it opens an Input. Enter or leaving the field saves, Escape restores the old value, and an unchanged value sends nothing. `validate` keeps the field open with a message (`role="alert"`, linked by `aria-describedby`). An async `onSave` shows Saving, then Saved; a failure keeps the field open with "Could not save" and Retry. When the edit ends, focus returns to the edit button unless the person has already moved to another control (#371). Use a form for several fields that belong together.
- Size: button and Input `min-h-10` (48px on touch); width fills the parent
- Padding / gap: button `px-3 py-1`, `gap-2`; the parts stack with `gap-1`
- Radius / border: button `rounded-md`; Input inherited
- Text: value `text-body`, empty placeholder `text-muted-foreground`; indicator and message `text-caption`
- Icon size: edit icon `size-4`; Spinner `sm` while saving (decorative)
- States: hover `bg-accent`; focus `ring-[3px] ring-ring`; the field is disabled while saving; the indicator is a polite `role="status"` that is always in the page (idle is empty); error text uses `text-destructive`
- Differs from the spec: none.

## AutosaveIndicator

- Source: `src/components/inline-edit/autosave-indicator.tsx`
- Use: says whether a change made without a Save button has been kept. A polite `role="status"` that is always in the page, so a screen reader hears Saving, then Saved or Could not save; `idle` is empty. `onRetry` adds a Retry button after an error. InlineEdit shows one; use it on its own for any autosaving form.
- Size: `min-h-5`; Retry is a Button `sm` link
- Padding / gap: `gap-2`
- Radius / border: none
- Text: `text-caption text-muted-foreground`; the error state `text-destructive`
- Icon size: Spinner `sm` while saving (decorative, hidden from screen readers)
- States: idle (empty), saving, saved, error

## TrashList

- Source: `src/components/trash/trash.tsx` (exports TrashList; `trash-days.ts` has daysLeft and keptText; the backend side is in [trash-recipe.md](trash-recipe.md))
- Use: the screen of deleted records that can still be restored. Each row has the label, how long it is still kept ("29 days left", "Last day"), Restore and Delete forever. Delete forever and the optional Empty trash (`onEmpty`) ask first with ConfirmDialog. An empty trash is an EmptyState with `role="status"`.
- Size: List rows (44px, 48px on touch); buttons Button `sm`
- Padding / gap: row `gap-3`; actions `gap-2`; Empty trash sits above the list with `mb-3`
- Radius / border: inherited from List and Button
- Text: label `text-body-sm` truncated, days left `text-caption text-muted-foreground`
- Icon size: inherited from Button (icons are decorative; buttons carry the record name in `aria-label`)
- States: a Restore that returns a promise blocks a second Restore until it settles; a rejection is logged and the row stays
- Differs from the spec: none.

## DescriptionList (with DescriptionItem)

- Source: `src/components/description-list/description-list.tsx`
- Size: width fills container; no height rule
- Padding / gap: `gap-x-4` (16px) `gap-y-3` (12px); columns `grid-cols-1`, `sm:grid-cols-2|3` (default 2)
- Radius / border: none
- Text: `text-body-sm` on the list; label `<dt>` `text-muted-foreground`; value `<dd>` `m-0 break-words`
- Icon size: none
- States: none
- Differs from the spec: none. Item has `min-w-0`.

## Disclosure

- Source: `src/components/disclosure/disclosure.tsx`
- Size: summary `min-h-11` 44px / `pointer-coarse:min-h-12` 48px; width fills container
- Padding / gap: summary `px-4 py-2 gap-2`; content `px-4 pt-1 pb-4`
- Radius / border: `rounded-md border border-border bg-card text-card-foreground`; summary `rounded-md`
- Text: summary `text-body-sm font-medium`; content `text-body-sm`
- Icon size: ChevronDown `size-4` 16px, `text-muted-foreground`, rotates 180deg when open (`group-open:rotate-180`)
- States: default; hover none; focus summary `ring-[3px] ring-ring` (`outline-none`); open chevron rotated; disabled/invalid/loading/selected none
- Differs from the spec: summary has `cursor-pointer` (ok). Hover is not styled (siblings List/Button show `hover:bg-accent`): inconsistent (disclosure.tsx:38).

## Motion (Reveal, Stagger, PageTransition, Collapse)

- Source: `src/components/motion/reveal.tsx`, `src/components/motion/collapse.tsx`
- Size: none of their own; they wrap the content
- Padding / gap: none; the caller sets them
- Radius / border: none
- Text: none; inherits
- Motion: `duration-[var(--duration-normal)]` with `ease-[var(--ease-out)]` (`pop`: `ease-[var(--ease-spring)]`); stagger delay `calc(var(--stagger-step) * n)`, n up to 8; `Collapse` moves `grid-template-rows` 0fr to 1fr and opacity with `ease-[var(--ease-in-out)]`
- States: `Collapse` open or closed (closed: `inert`, `aria-hidden`, `opacity-0`); reduced motion removes the animation (`motion-reduce:animate-none`, `motion-reduce:transition-none`); others none
- Differs from the spec: none.

## Success (SuccessCheckmark, Confetti, SuccessScreen)

- Source: `src/components/success/success-checkmark.tsx`, `src/components/success/confetti.tsx`, `src/components/success/success-screen.tsx` (hook: `src/lib/use-reduced-motion.ts`)
- Size: checkmark 48px (`size`, 56px in the screen); screen fills its container
- Padding / gap: screen `px-6 py-10 gap-3`; action `mt-2`
- Radius / border: screen `rounded-xl border`; confetti pieces `rounded-[2px]`
- Text: title `text-body font-semibold`; description `text-body-sm text-muted-foreground`, `max-w-sm`
- Color: checkmark `text-success`; confetti `bg-primary`, `bg-success`, `bg-warning`, `bg-destructive`, `bg-muted-foreground`
- Motion: strokes `duration-[var(--duration-slow)]` with `ease-[var(--ease-out)]`, the check starts one `--duration-normal` later; confetti 1400ms (`duration`), at most `MAX_CONFETTI` (60) pieces, `ease-[var(--ease-out)]`; reduced motion: strokes complete at once, confetti not rendered
- States: checkmark drawing or drawn (`data-state`); confetti inactive or flying; others none
- Differs from the spec: none.

## Achievements (Streak, AchievementBadge, CompletionStamp, CompletedText)

- Source: `src/components/achievement/streak.tsx`, `src/components/achievement/achievement-badge.tsx`, `src/components/achievement/completion-stamp.tsx`, `src/components/achievement/completed-text.tsx`
- Size: badge `min-h-11` 44px, icon circle `size-10`; streak week marks `size-3`; stamp by content
- Padding / gap: badge `p-3 gap-3`; stamp `px-3 py-1`; streak `gap-1`, marks `gap-2`
- Radius / border: badge `rounded-md border` (earned `border-solid border-success`, locked `border-dashed`); stamp `rounded-md border-2 border-success`; marks `rounded-full`
- Text: streak `text-body font-semibold`, best `text-body-sm`; badge title `text-body-sm font-semibold`; stamp label `text-body-sm font-bold uppercase`, date `text-xs` (12px); completed text `text-muted-foreground line-through`
- Icon size: flame `size-5` (`text-warning` when active), badge `size-5`; icons hidden from screen readers
- States: streak active or none; badge earned or locked; task done or open; others none
- Differs from the spec: none.

## Sortable (SortableList, KanbanBoard)

- Source: `src/components/sortable/sortable.tsx`
- Source: `src/components/sortable/move.ts` (helpers `moveItem`, `moveBetween`, `findItem`, `sameOrder`, `indexFromPoint`, `columnFromPoint`)
- Size: grip `size-11` 44px / `pointer-coarse:size-12` 48px; rows fill the container; board columns `md:auto-cols-fr`, stacked below 768px
- Padding / gap: row `p-1 gap-1`; list `gap-2`; column `p-2 gap-2`, `gap-3` between columns
- Radius / border: rows `rounded-md border bg-card`; column `rounded-lg bg-muted/40`; grip `rounded-md`
- Text: item `text-body-sm`; column heading `text-body-sm font-semibold` with the count in `text-muted-foreground`
- Icon size: grip `size-4`, hidden from screen readers
- States: default; grip hover `bg-accent`; focus `ring-[3px] ring-ring`; picked up `aria-pressed` (grip `bg-accent`, grabbing cursor, row `border-ring shadow-md`); empty column text; disabled/invalid/loading none
- Differs from the spec: none. The grip uses `touch-none` so a drag does not scroll the page.

## ExternalLink

- Source: `src/components/external-link/external-link.tsx` (helper: web-link.ts `safeWebUrl`)
- Size: `min-h-11` 44px / `pointer-coarse:min-h-12` 48px; width by content (`inline-flex`)
- Padding / gap: `gap-1` (4px); no padding
- Radius / border: `rounded-sm`
- Text: inherits parent size; `text-primary underline underline-offset-4`; sr-only suffix "(opens in a new tab)"
- Icon size: `size-3.5` 14px (external-link.tsx:31)
- States: default `text-primary` underlined; hover none; focus `ring-[3px] ring-ring`; unsafe URL renders a plain `<span>`; others none
- Differs from the spec: no hover style (Markdown link and PageHeader link also have none, but Button variant link has `hover:underline`); unsafe-URL span ignores `data-slot` and other props (external-link.tsx:17).

## FileField

- Source: `src/components/file-field/file-field.tsx` (helper: download-blob.ts)
- Size: `min-h-10` 40px / `pointer-coarse:min-h-12` 48px; width by content (`inline-flex`)
- Padding / gap: `px-4 py-2 gap-2`
- Radius / border: `rounded-md border border-input bg-background`
- Text: `text-body-sm font-medium`
- Icon size: none
- States: default `bg-background`; hover `bg-accent text-accent-foreground`; focus `has-focus-visible:ring-[3px] ring-ring`; disabled `has-disabled:opacity-50 cursor-not-allowed`; invalid, loading none; selected: with `showFileName` the chosen name (or "N files") shows beside the button in `text-body-sm text-muted-foreground` as a polite status (#270)
- Differs from the spec: none; it copies the outline Button look by hand rather than reusing `Button` (inconsistent with BackupSection's export button only if tokens drift).

## LevelStatusBadge

- Source: `src/components/goal-level/level-status.tsx` (helpers: level-format.ts `statusText`, `levelName`, `levelPeriod`, `daysLeftText`)
- Size: inline; one or two `Badge`s
- Padding / gap: `gap-1` between the status and the Late badge
- Radius / border: from `Badge`
- Text: from `Badge` (`text-caption`)
- Icon size: none
- States: over `default`, met `success`, partial `warning`, missed `destructive`, no result `outline` "Not recorded", late adds an `outline` "Late"
- Differs from the spec: none

## LevelLadder

- Source: `src/components/goal-level/level-ladder.tsx`
- Size: width fills container; one row per level
- Padding / gap: list `gap-2`; row `p-3 gap-x-3 gap-y-1`, `grid-cols-[4rem_1fr]`, `sm:grid-cols-[4rem_1fr_auto]`
- Radius / border: row `rounded-lg border`; current row `border-primary bg-accent`
- Text: level `text-title`; target `text-body-sm` with `font-medium`; period `text-meta text-muted-foreground`
- Icon size: none
- States: current (`aria-current="step"`, sr-only "(current level)"); each row has the id `lv<n>` and `scroll-mt-20` for anchor links
- Differs from the spec: none

## LevelCard

- Source: `src/components/goal-level/level-card.tsx`
- Size: width fills container; from `Card`
- Padding / gap: `Card` with `gap-4`; content `gap-4`; linked goals `gap-1`
- Radius / border: from `Card`
- Text: title `text-title` (`h2` default, `headingLevel`); description `text-body-sm text-muted-foreground`; linked goal links `text-body-sm text-primary`, kind `text-caption`
- Icon size: none
- States: no result (indeterminate `ProgressBar`, "No result yet", "Not recorded"); the bar is capped at 100 % and its value text gives the real rate; link focus `ring-[3px] ring-ring`, `min-h-10` / `pointer-coarse:min-h-12`, `cursor-pointer`
- Differs from the spec: none

## LevelResultEntry

- Source: `src/components/goal-level/level-result-entry.tsx`
- Size: width fills container
- Padding / gap: form `gap-4`; field groups `gap-2`; actions `gap-3`
- Radius / border: from `NumberInput`, `DateField`, `Button`
- Text: visible labels `text-body-sm font-medium` over every field ("Measured on" over the date); preview `text-body-sm text-muted-foreground` (`aria-live="polite"`); errors from `FieldError`
- Icon size: from `NumberInput` and `DateField`
- States: invalid value or date (`aria-invalid` and `aria-describedby` to the message; a refused save focuses the first one), busy (`BusyButton`: keeps focus, ignores presses), with `previewStatus` a hint and a preview badge once a number is typed; with `levels` a "For level" `NativeSelect` that follows the measured day until it is changed
- Differs from the spec: none

## RevisionHistory

- Source: `src/components/goal-level/revision-history.tsx`
- Size: width fills container
- Padding / gap: section `gap-3`; list `gap-2`; item `p-3 gap-1`
- Radius / border: item `rounded-lg border`
- Text: heading `text-title`; item title `text-body-sm font-medium`; date `text-meta text-muted-foreground`; old value `del` muted, new value `ins` without underline; reason `text-caption text-muted-foreground`
- Icon size: none
- States: empty ("No changes yet"); with `onReplan` an outline `BusyButton`
- Differs from the spec: none

## SubGoalList

- Source: `src/components/goal-level/sub-goal-list.tsx`
- Size: width fills container
- Padding / gap: groups `gap-4`; group `gap-1`; item `py-2 gap-x-3 gap-y-1`; measured line `pl-7 gap-2`
- Radius / border: items divided by `divide-y`
- Text: group title `text-body-sm font-medium`; count `text-meta`; item label from `Label`; done items `text-muted-foreground line-through`
- Icon size: from `Checkbox` and `IconButton`
- States: `onEdit` and `onDelete` add an `IconButton` each at the end of the row; done, not done, read-only (checkbox disabled without `onToggle`), empty group ("No sub-goals yet."); item row `min-h-10` / `pointer-coarse:min-h-12`
- Differs from the spec: none

## AiShell

- Source: `src/components/layout/ai-shell.tsx` (helpers ToolCall, ChatPanel, AiShellPanel)
- Size: trigger Button ghost `icon` 40 / 48; panel `SheetContent side="right"` `w-full sm:max-w-md` (448px); Allow/Refuse `size="sm"` 36 / 48; Send and New conversation `icon` 40 / 48; Textarea `rows={2}`
- Padding / gap: log `px-4 space-y-3`; form `gap-2 p-4 border-t`; tool call `p-2`, `mt-1`/`mt-2 gap-2`; message indent `ml-8` (user) / `mr-4`
- Radius / border: tool call `rounded-md border bg-muted/40`; limit and error `rounded-md border border-destructive/50 p-2`
- Text: `text-body-sm` body; `text-caption text-muted-foreground` for role, status, JSON; error `text-destructive`
- Icon size: BotIcon / SendIcon / RotateCcwIcon default Button svg `size-4` 16px
- States: default; hover inherited; focus inherited; waiting shows Allow/Refuse; failed `border-destructive/50`; a refusal for missing consent adds an outline link "Open the consent page" under the error (#399); Send `aria-disabled` while busy or empty -> `opacity-50`; others inherited
- Differs from the spec:
  - ai-shell.tsx:28 hard-coded `text-body-sm`/`text-caption` are fine; no raw sizes.

## CapturePanel

- Source: `src/components/layout/capture-panel.tsx` (Atlas pattern: quick capture / confirm before write; opened from the AI shell's "Quick capture" switch, #1313)
- Size: Input and Buttons default (40 / 48 on touch); proposal row `p-3` with a Checkbox; fills the AI shell sheet below the mode switch
- Padding / gap: panel `gap-3 px-4 pb-4`, form `gap-2`, proposal list `gap-2`, row `gap-3`, action row `gap-2`
- Radius / border: proposal row `rounded-md border border-border`
- Text: label from `Label`; proposal title `font-medium`; values `text-body-sm text-muted-foreground`; messages `text-body-sm` (error `text-destructive`); results `text-body-sm`, failed `text-destructive`
- Icon size: none
- States: idle; reading (Review shows "Reading…", `aria-disabled` while busy or empty); proposals listed (each can be unchecked; Record N items `aria-disabled` at 0; Cancel); recording (Cancel `aria-disabled`); results (Done / Failed in words, not colour alone); status or error message (`role="status"` / `role="alert"`). The state is held by the AI shell (`useCapture`), so all of it survives closing the panel (#363)
- Differs from the spec: none

## AppShell

- Source: `src/components/layout/app-shell.tsx` (helpers NavList, AppsAndTheme; type `NavItem`)
- Top bar under 768px: menu, home, search, the app's `actions` and the AI button. The app switcher and the theme are in the menu sheet, under the pages; with a bottom tab bar an "Apps and theme" icon button opens the sheet. With the account menu and the AI button the bar fits 320px on touch (#389)
- Size: see "Page layout". Header row `h-14` 56px; sidebar 240px; mobile Sheet `w-72` 288px; icon buttons ghost `icon` 40 / 48; home link `min-h-11 min-w-11` 44px, touch `min-h-12 min-w-12` 48px, `cursor-pointer`
- Padding / gap: header `gap-2`, actions `gap-1`, side `max(safe-area, --page-x)`; main `py-6` + `--page-x`; menu `p-2`, items `px-3 gap-3`, list `gap-1`
- Radius / border: header `border-b`; sidebar `border-r`; footer `border-t`; menu item and home link `rounded-md`; skip link `rounded-md`
- Text: menu item `text-body-sm`, active `font-medium`; footer `text-caption text-muted-foreground`; skip link inherited
- Icon size: menu item icon `size-4` 16px; app icon `size-6` 24px; top bar icon buttons svg `size-4` (Button default)
- States: menu item default `text-body-sm`; hover `bg-sidebar-accent text-sidebar-accent-foreground`; active (current page) `bg-sidebar-accent font-medium text-sidebar-accent-foreground`; focus `ring-[3px] ring-sidebar-ring`; header `bg-background/95` (`/80` with backdrop-filter); skip link visible on focus `bg-primary text-primary-foreground`; disabled/invalid/loading none
- Differs from the spec: none.

## BottomTabBar

- Source: `src/components/layout/bottom-tab-bar.tsx`
- Size: tab `min-h-14` 56px, width `flex-1`; at most 5 tabs (more, or `more.always`: up to 4 and a "More" button)
- Padding / gap: tab `px-1`, icon over label `gap-1`; bar adds the bottom, left and right safe-area insets
- Radius / border: bar `border-t`; no radius
- Text: `text-caption`, label `truncate`; count `text-caption text-destructive-foreground` on `bg-destructive`, `rounded-full min-w-5`, over the icon's corner
- Icon size: `ICON_SIZE.menu` 16px
- States: default `text-muted-foreground`; hover `text-foreground`; current `aria-current="page"` `font-medium text-primary`; "More" has the same look and `aria-current="true"` on a page without a tab or with `more.active`; focus `ring-[3px] ring-ring` inset; disabled/invalid/loading none
- Differs from the spec: none. Tabs are 56px, above the 48px touch target.

## NavigationRail

- Source: `src/components/layout/navigation-rail.tsx`
- Size: rail `w-20` 80px; item `min-h-14` 56px; icon pill `h-8 w-12`
- Padding / gap: list `p-2 gap-1`; item `px-1 py-2 gap-1`
- Radius / border: item `rounded-md`; icon pill `rounded-full`
- Text: `text-caption`, label `truncate`
- Icon size: `ICON_SIZE.menu` 16px
- States: default `text-muted-foreground`; hover `text-foreground`, pill `bg-sidebar-accent/60`; current `aria-current="page"` `font-medium`, pill `bg-sidebar-accent`; focus `ring-[3px] ring-sidebar-ring`; disabled/invalid/loading none
- Differs from the spec: none.

## SafeArea

- Source: `src/components/layout/safe-area.tsx`
- Size: none (a div)
- Padding / gap: `pt/pr/pb/pl-[env(safe-area-inset-*)]` for the named edges only
- Radius / border: none
- Text: inherited
- Icon size: none
- States: none; insets are 0 without `viewport-fit=cover`
- Differs from the spec: none.

## AdaptivePanel

- Source: `src/components/adaptive-panel/adaptive-panel.tsx`
- Size: bottom sheet `max-h-[80dvh]` (Drawer); drawer from the right edge (Sheet default width)
- Padding / gap: body `px-4` with its own scroll; header and footer inherited
- Radius / border: inherited from Drawer (`rounded-t-lg`) and Sheet
- Text: inherited (title, description)
- Icon size: close button inherited (16px)
- States: closed; open; Escape or the close button closes; drag down closes the bottom sheet; disabled/invalid/loading none. The layout is chosen on opening and kept until it closes (#362)
- Differs from the spec: none. The switch is at 768px (md), not 640px like ResponsiveModal.

## Popover

- Source: `src/components/ui/popover.tsx` (parts: Popover, PopoverTrigger, PopoverAnchor, PopoverContent, PopoverClose; look shared in `src/components/ui/overlay-styles.ts`)
- Size: `w-72` 288px, at most `100vw - 2rem`; height by content
- Padding / gap: `p-3`
- Radius / border: `rounded-md border bg-popover`, `shadow-md`
- Text: set by its content
- Icon size: none
- States: open and close motion (fade, zoom, slide from the trigger side); focus stays inside; Escape closes; disabled/invalid/loading none
- Differs from the spec: none.

## Tooltip

- Source: `src/components/ui/tooltip.tsx` (parts: Tooltip, which wraps its own provider so no `TooltipProvider` is needed, and the optional TooltipProvider; the icon button helper is in `src/components/ui/icon-button.tsx`: IconButton; look shared in `src/components/ui/overlay-styles.ts`)
- Size: `max-w-xs` 320px; height by content
- Padding / gap: `px-3 py-2`
- Radius / border: `rounded-md`, no border; `bg-foreground text-background`
- Text: `text-caption`
- Icon size: none
- States: open and close motion; shows on pointer hover and keyboard focus, never on touch; Escape and blur close; no controls inside
- IconButton: a ghost `Button` of size `icon` (40px, 48px on touch) whose one `label` is its `aria-label` and its tooltip text. AppShell's top bar uses it for "Open menu" and "Search this app", the theme menu, the app switcher and the AI assistant; `AppShell` mounts one `TooltipProvider` around the whole shell.
- Differs from the spec: none.

## HoverCard

- Source: `src/components/ui/hover-card.tsx` (parts: HoverCard, HoverCardTrigger, HoverCardContent; look shared in `src/components/ui/overlay-styles.ts`)
- Size: `w-72` 288px, at most `100vw - 2rem`; height by content
- Padding / gap: `p-3`
- Radius / border: `rounded-md border bg-popover`, `shadow-md`
- Text: set by its content
- Icon size: none
- States: opens after 300ms, closes after 150ms; also on keyboard focus; pointer only otherwise; no controls inside
- Differs from the spec: none.

## ContextMenu

- Source: `src/components/ui/context-menu.tsx` (parts: ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator; look shared in `src/components/ui/overlay-styles.ts`)
- Size: `min-w-[8rem]`; item `min-h-10` 40px / `pointer-coarse:min-h-12` 48px
- Padding / gap: list `p-1`; item `px-2 py-2`, `gap-2`
- Radius / border: list `rounded-md border`, `shadow-md`; item `rounded-sm`
- Text: item `text-body-sm`; label `text-caption font-medium text-muted-foreground`
- Icon size: `size-4` 16px inside an item
- States: focused item `bg-accent text-accent-foreground`; destructive item `text-destructive`; disabled `opacity-50`; same look as DropdownMenu

## KpiCard

- Source: `src/components/kpi-card/kpi-card.tsx` (helper `src/components/kpi-card/sparkline.tsx`: `Sparkline`)
- Size: card width by its container; sparkline `h-7` 28px, full width
- Padding / gap: card `p-4` (`xl:p-5`), `gap-3`; change `gap-1`
- Radius / border: inherited from Card (`shadow-none`)
- Text: label `text-caption`; value `text-stat`; unit `text-caption`; change `text-meta font-medium`; note `text-meta`
- Icon size: the passed icon in a `p-2` chip, as in StatCard; sparkline last point radius 2
- States: change tone `good` `text-success`, `bad` `text-destructive`, `neutral` `text-muted-foreground`; no hover, focus or animation (not interactive); disabled/invalid/loading none
- Differs from the spec: none.

## ResponsiveGrid

- Source: `src/components/dashboard/grids.tsx`
- Size: columns 1 / 2 (sm) / 3 (lg) / 4 (xl) by `columns`; also exports BentoGrid and BentoItem
- Padding / gap: `gap-[var(--stack-gap)]` (12px, 16px from sm)
- Radius / border: none
- Text: none
- Icon size: none
- States: none; BentoGrid rows `auto-rows-[minmax(8rem,auto)]`, 1 / 2 / 4 columns, spans from sm
- Differs from the spec: none.

## DashboardLayout

- Source: `src/components/dashboard/dashboard-layout.tsx`
- Size: full width; also exports DashboardSection
- Padding / gap: layout `gap-[var(--section-gap)]`; section `gap-[var(--stack-gap)]`; heading block `gap-1`
- Radius / border: none
- Text: heading `text-title`; description `text-body-sm text-muted-foreground`
- Icon size: none
- States: none; each section is a region named by its heading

## StickyActionBar

- Source: `src/components/scroll-aids/sticky-action-bar.tsx`
- Size: buttons keep their own 40 / 48; bar height by content
- Padding / gap: `px-[var(--page-x)] pt-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]`, `gap-2`
- Radius / border: `border-t`; no radius
- Text: inherited
- Icon size: inherited
- States: `sticky bottom-0` above content (`--z-sticky`); buttons stacked (`flex-col-reverse`) under 640px, in a row right-aligned from `sm`; disabled/invalid/loading none
- Differs from the spec: none.

## ScrollShadows

- Source: `src/components/scroll-aids/scroll-shadows.tsx` (helper scroll-edges.ts: `hiddenEdges`)
- Size: fills its container (`h-full w-full`); shadow strips `h-4` / `w-4` 16px
- Padding / gap: none
- Radius / border: area `rounded-sm`
- Text: inherited
- Icon size: none
- States: shadow opacity 0 or 100 by scroll position (`transition-opacity`, none with reduced motion); focus `ring-[3px] ring-ring`; disabled/invalid/loading none
- Differs from the spec: none.

## BackToTop

- Source: `src/components/scroll-aids/back-to-top.tsx`
- Size: ghost-outline `icon` Button 40 / 48
- Padding / gap: fixed `right-4 bottom-[calc(env(safe-area-inset-bottom)+1rem)]`
- Radius / border: inherited from Button; `shadow-md`
- Text: none (name by `aria-label`)
- Icon size: `BackToTopIcon` 16px
- States: hidden until scrolled past the threshold; hover, focus inherited; disabled/invalid/loading none

## CommandPalette

- Source: `src/components/command-palette/command-palette.tsx`
- Size: Dialog content, full screen under 640px, `sm:top-[20%]` above; field `h-10` 40px / `pointer-coarse:h-12` 48px; option `min-h-10` / `pointer-coarse:min-h-12`; list `max-h-[60dvh]`
- Padding / gap: option `px-3 py-1`; group `gap-1`; list `gap-3`
- Radius / border: field box `rounded-md border`; option `rounded-md`; shortcut `rounded-sm border bg-background`
- Text: option `text-body-sm`; group label `text-caption font-medium text-muted-foreground`; shortcut `text-caption`
- Icon size: search icon `size-4` 16px
- States: active option `bg-accent text-accent-foreground`; focus stays in the field (`ring-[3px] ring-ring` on the box); empty text; disabled/invalid/loading none
- Differs from the spec: none.

## ShortcutsModal

- Source: `src/components/command-palette/shortcuts-modal.tsx`
- Size: Dialog content; list `max-h-[60dvh]`
- Padding / gap: groups `gap-4`; rows `gap-1`; row `gap-3`
- Radius / border: key `rounded-sm border bg-background`
- Text: row `text-body-sm`; group title `text-caption font-medium text-muted-foreground`; key `text-caption`
- Icon size: close button inherited from Dialog
- States: none beyond Dialog; disabled/invalid/loading none
- Differs from the spec: none.

## SettingsGroup and SettingsRow

- Source: `src/components/settings/settings-list.tsx`
- Size: row `min-h-14` 56px; the text block `basis-48` and the control wrap under it on a phone
- Padding / gap: row `px-4 py-3`, `gap-x-4 gap-y-2`; group `gap-2`
- Radius / border: list `rounded-lg border bg-card`, rows `divide-y divide-border`
- Text: group title `text-body font-medium`; description `text-body-sm text-muted-foreground`; row label `text-body-sm font-medium`; row description `text-caption text-muted-foreground`
- Icon size: none
- States: label `cursor-pointer` when it names a control; not interactive otherwise; disabled/invalid/loading belong to the control
- Differs from the spec: none.

## ThemeSwitcher

- Source: `src/components/settings/theme-switcher.tsx`
- Size: SegmentedControl, option `min-h-10` 40px / `pointer-coarse:min-h-12` 48px
- Padding / gap / radius / text / states: inherited from SegmentedControl
- Differs from the spec: none.

## NotificationSettings

- Source: `src/components/settings/notification-settings.tsx`
- Size: a SettingsGroup with a Switch per row (track 20px high, 44px press area)
- States: switches `disabled` (opacity 50) without push permission or while a change is saved; the hint is the group description
- Differs from the spec: none.

## MultiSelect

- Source: `src/components/multi-select/multi-select.tsx`
- Size: field is the Input (`h-10` 40px / `pointer-coarse:h-12` 48px); option `min-h-10` / `pointer-coarse:min-h-12`; list `max-h-72`
- Padding / gap: root `gap-2`; chips `gap-2`; list `p-1`; option `px-2 py-2`, `gap-2`
- Radius / border: list `rounded-md border`; option `rounded-sm`
- Text: option `text-body-sm`; empty message `text-body-sm text-muted-foreground`
- Icon size: selected check `size-4` 16px
- States: active option `bg-accent text-accent-foreground`; selected option shows the check and `aria-selected`; empty message; disabled follows Input; invalid/loading none
- Differs from the spec: none.

## TagChip

- Source: `src/components/multi-select/tag-chip.tsx`
- Size: `min-h-8` 32px; remove button `size-8` 32px
- Padding / gap: `pr-1 pl-3`, `gap-1`
- Radius / border: `rounded-full border`, `bg-muted`
- Text: `text-body-sm`, label `break-all`
- Icon size: close icon `size-4` 16px
- States: remove hover `bg-accent`; focus `ring-[3px] ring-ring`; disabled `cursor-not-allowed` with reduced opacity; invalid/loading none
- Differs from the spec: the remove target is 32px, smaller than the 44px touch minimum; the chip row is a secondary control next to a 40/48px field.

## TagInput

- Source: `src/components/multi-select/tag-input.tsx`
- Size: field is the Input (`h-10` 40px / `pointer-coarse:h-12` 48px); chips as in TagChip
- Padding / gap: root `gap-2`; chips `gap-2`
- Radius / border: inherited from Input and TagChip
- Text: inherited
- Icon size: none (chips carry their own)
- States: field disabled when `disabled`; read-only at `maxTags`, with a status line `text-caption text-muted-foreground`; removing a chip moves focus to the next chip or the field; Enter or comma adds a tag, Backspace on an empty draft removes the last, blur adds a pending draft; invalid/loading none
- Differs from the spec: none.

## WelcomeScreen

- Source: `src/components/onboarding/welcome-screen.tsx`
- Size: `max-w-md`, centered; highlights full width
- Padding / gap: root `py-8`, `gap-4`; highlight `px-3 py-2`; buttons `gap-2`
- Radius / border: highlight `rounded-md border bg-card`
- Text: title `text-title font-semibold`; sentence `text-body text-muted-foreground`; highlights `text-body-sm`
- Icon size: none
- States: buttons from Button (40px / 48px on touch); no animation
- Differs from the spec: none.

## SetupChecklist

- Source: `src/components/onboarding/setup-checklist.tsx`
- Size: a full-width card; row `py-2`; the text block `basis-40`, the action wraps under it on a phone
- Padding / gap: card `p-4`, `gap-3`; row `gap-x-3 gap-y-2`
- Radius / border: `rounded-lg border bg-card`; rows `divide-y divide-border`
- Text: title `text-body font-medium`; step `text-body-sm font-medium`; note `text-caption text-muted-foreground`
- Icon size: `size-4` 16px (done `text-success`, open `text-muted-foreground`)
- States: done steps muted with a "(done)" text for screen readers; open steps have an outline `sm` Button; progress bar from ProgressBar
- Differs from the spec: none.

## CoachMark

- Source: `src/components/onboarding/coach-mark.tsx`
- Size: `w-72`, at most the viewport minus 1rem; buttons `sm`
- Padding / gap: `p-4`, `gap-2`; side offset 8px
- Radius / border: `rounded-lg border bg-popover shadow-md`
- Text: title `text-body-sm font-medium`; text `text-body-sm text-muted-foreground`; step `text-caption`
- Icon size: none
- States: takes no focus on open; Escape closes it; no animation of its own
- Differs from the spec: none.

## WhatsNew

- Source: `src/components/onboarding/whats-new.tsx`
- Size: Dialog content (`sheet` below 640px); list `max-h-[60dvh]`
- Padding / gap: releases `gap-4`; items `ps-5`
- Radius / border: inherited from Dialog
- Text: release `text-body-sm font-medium`; date `text-caption text-muted-foreground`; items `text-body-sm`
- Icon size: close button inherited from Dialog
- States: none beyond Dialog

## PermissionPriming

- Source: `src/components/permission/permission-priming.tsx`
- Size: a card; buttons are Button (40px / 48px on touch) and wrap on a phone
- Padding / gap: card `p-4`, `gap-3`; buttons `gap-2`
- Radius / border: `rounded-lg border bg-card`
- Text: title `text-body font-medium`; reason and examples `text-body-sm`; reassurance `text-caption text-muted-foreground`
- Icon size: none
- States: buttons disabled while `busy`; no hover or animation of their own
- Differs from the spec: none.

## PermissionRecovery

- Source: `src/components/permission/permission-recovery.tsx`
- Size: a card; buttons are Button (40px / 48px on touch) and wrap on a phone
- Padding / gap: card `p-4`, `gap-3`; buttons `gap-2`
- Radius / border: `rounded-lg border bg-card`
- Text: title `text-body font-medium`; consequence and steps `text-body-sm`
- Icon size: none
- States: "Check again" disabled while `checking`; no hover or animation of their own

## RecurrencePicker

- Source: `src/components/recurrence-picker/recurrence-picker.tsx` (helpers `src/components/recurrence-picker/recurrence.ts`: `describeRecurrence`, `normalizeRecurrence`)
- Size: segmented control and number input as in their own entries (40px / `pointer-coarse:` 48px); weekday chips `min-h-10` / `pointer-coarse:min-h-12`
- Padding / gap: root `gap-3`; interval and month-day rows `gap-2`; chips `gap-2`
- Radius / border: inherited from SegmentedControl, NumberInput and ToggleChips
- Text: unit and labels `text-body-sm`; summary sentence `text-body-sm text-muted-foreground`
- Icon size: the number input's − and + icons, inherited
- States: interval and month-day fields keep what is typed until blur; the last weekday cannot be switched off; disabled turns every control off; invalid/loading none

## FileUpload

- Source: `src/components/file-upload/file-upload.tsx` (helpers `src/components/file-upload/upload-files.ts`)
- Size: the zone grows with its content; the button is FileField (`min-h-10` 40px / `pointer-coarse:min-h-12` 48px)
- Padding / gap: zone `p-4`, `gap-2`; root `gap-2`; rejected list `gap-1`
- Radius / border: zone `rounded-md border border-dashed border-input`
- Text: prompt `text-body-sm`; rules hint `text-caption text-muted-foreground`; rejected list `text-body-sm text-destructive`
- Icon size: UploadIcon `size-6` 24px
- States: dragging over `border-primary bg-accent` (`data-over`); disabled `opacity-50` and takes no files; rejected files listed with `role="alert"`; invalid/loading none
- Differs from the spec: none.

## UploadQueue

- Source: `src/components/file-upload/upload-queue.tsx`
- Size: rows by content; preview `size-10` 40px; Retry and Remove are icon buttons `size-10` / `pointer-coarse:size-12`; progress bar `h-2`
- Padding / gap: row `p-3`, `gap-3`; text column `gap-1`; list `gap-2`
- Radius / border: row `rounded-md border`; preview `rounded-sm border`
- Text: name `text-body-sm font-medium`; size `text-body-sm text-muted-foreground`; status `text-caption`
- Icon size: RetryIcon and CloseIcon inherited from the icon button
- States: queued "Waiting", uploading with the bar and percent, done "Uploaded", error `text-destructive` with the reason and `role="alert"`; no preview for a non-image; hover/focus inherited from Button; disabled/invalid none
- Differs from the spec: none.

## AppSwitcher

- Source: `src/components/layout/app-switcher.tsx`
- Size: trigger ghost `icon` 40 / 48; menu from `ui/dropdown-menu.tsx` (item heights inherited)
- Padding / gap: inherited from DropdownMenu
- Radius / border: inherited
- Text: inherited (label "Apps"; items link `flex-1`)
- Icon size: LayoutGridIcon `size-4` 16px; CheckIcon (current app) inherited size
- States: default; hover/focus inherited; current app `aria-current="page"` + CheckIcon; hidden when `APPS.length < 2`, and under 768px in AppShell, where the menu sheet lists the apps (#389); others none
- Differs from the spec: none in this file (item height is in `ui/dropdown-menu.tsx`, not checked here).

## AccountMenu

- Source: `src/components/account-menu/account-menu.tsx`
- Size: trigger `size-10` 40 / `pointer-coarse:size-12` 48 round button; avatar `size-8` 32px in the button, `size-10` 40px in the menu header; menu `min-w-56`, at most 20rem
- Padding / gap: header gap `gap-3`; other spacing inherited from DropdownMenu
- Radius / border: avatar `rounded-full`; menu inherited
- Text: name `text-body-sm font-medium`; email and plan `text-caption text-muted-foreground`, truncated; initials `text-caption font-medium`
- Icon size: SignOutIcon `size-4` 16px
- States: default; hover/focus inherited (trigger shows the focus ring); initials when there is no picture or it fails to load; no plan line without a plan; name line left out when the name is empty (the email names the button)
- Differs from the spec: none.

## ThemeToggle

- Source: `src/components/layout/theme-toggle.tsx`
- Size: trigger ghost `icon` 40 / 48
- Padding / gap: inherited from DropdownMenu
- Radius / border: inherited
- Text: inherited; labels System / Light / Dark
- Icon size: Monitor/Sun/Moon `size-4` 16px (Button default)
- States: default; hover/focus inherited; selected radio item shows the dropdown's own indicator (inherited); hidden under 768px in AppShell, where the menu sheet has `ThemeSwitcher` (#389)
- Differs from the spec: none.

## List

- Source: `src/components/list/list.tsx`
- Size: width fills container; rows see ListItem
- Padding / gap: none on the list
- Radius / border: `rounded-md border border-border bg-card text-card-foreground`; rows separated by `divide-y divide-border`
- Text: inherits; rows `text-body-sm`
- Icon size: none
- States: none (rows are not styled for hover; actions are separate controls)
- Differs from the spec: none.

## ListItem

- Source: `src/components/list/list.tsx`
- Size: `min-h-11` 44px / `pointer-coarse:min-h-12` 48px; width fills
- Padding / gap: `px-4 py-2 gap-3` (16/8px, 12px)
- Radius / border: none (the List has it)
- Text: `text-body-sm`
- Icon size: none
- States: none
- Differs from the spec: none. Rows are 44px while the search result options are `min-h-10` (see SearchDialog): inconsistent row height.

## ListItemActions

- Source: `src/components/list/list.tsx`
- Size: `shrink-0`; pushed right with `ml-auto`
- Padding / gap: `gap-2` (8px)
- Radius / border: none
- Text: inherits
- Icon size: none
- States: none
- Differs from the spec: none.

## GroupedListGroup

- Source: `src/components/list/grouped-list.tsx` (`GroupedList` is the column that stacks the groups, `gap-4`)
- Use: records grouped by day or category. A named `section` with a heading that sticks to the top of the scroll area (`sticky top-0 z-10 bg-background`) while its rows pass under it, then a `List`. Heading level 2 to 4 (default h3), so a screen reader can jump between groups. An optional count sits beside the name.
- Size: heading `py-2`; rows see ListItem
- Padding / gap: heading `px-1`; the list sits flush under the heading
- Radius / border: heading `border-b border-border`; the list has no top border or top radius
- Text: heading `text-body-sm font-semibold`; count `font-normal text-muted-foreground tabular-nums`, written "(2)" after the name
- Icon size: none
- States: none
- Differs from the spec: none. The sticky heading needs a scroll area above it (the page or a scrolling panel).

## Timeline

- Source: `src/components/list/timeline.tsx` (`Timeline` is an `ol`, `TimelineItem` is the entry)
- Use: a history with a time, a title and optional detail, in the order the app passes. The dot and the line are decoration (`aria-hidden`); `tone` colours the dot (default, success, warning, destructive) and `status` says the same in words for a screen reader, spoken before the title.
- Size: dot `size-3` (12px); line `w-px`; entries `pb-6` apart
- Padding / gap: dot to text `gap-3`; title and time `gap-x-3`; detail `gap-1` below
- Radius / border: dot `rounded-full`; line `bg-border`
- Text: `text-body-sm`; title `font-medium`; time and detail `text-muted-foreground`, time `tabular-nums` in a `<time>`
- Icon size: none
- States: none (entries are not controls)
- Differs from the spec: none.

## ListToolbar

- Source: `src/components/list-toolbar/list-toolbar.tsx` (helper: list-query.ts)
- Size: Input `h-10` 40 / `min-h-12` 48; NativeSelect `h-10` / `min-h-12`; Reset Button default 40 / 48; search field `sm:min-w-56` (224px) `sm:flex-1`; select `sm:w-44` (176px); full width on mobile
- Padding / gap: form `gap-3` (12px); row `gap-3`; label-to-control `gap-2` (8px); count `min-h-5` (20px)
- Radius / border: inherited from Input, NativeSelect, outline Button
- Text: labels `text-body-sm font-medium`; count `text-body-sm text-muted-foreground`
- Icon size: NativeSelect chevron `size-4` 16px (inherited)
- States: default; hover/focus/invalid/disabled inherited from Input, NativeSelect; Reset shown only when something differs from default; others none
- Differs from the spec: none. Note: the search field keeps the text as typed while the page's value differs only in spaces around it, so a trimmed URL value does not remove a typed space (#386). It is a `type="search"` free text field (needed; filters use NativeSelect, ok).

## LoadingRegion

- Source: `src/components/load-state/load-state.tsx`
- Size: width fills container; shapes from `ui/skeleton.tsx` (card `p-6`, `rounded-xl`; list avatar `size-10`)
- Padding / gap: `cards` shape `gap-4` (16px); list `gap-4` (inherited)
- Radius / border: inherited (`rounded-md bg-accent animate-pulse`; card `rounded-xl border`)
- Text: none visible (label is `aria-label`)
- Icon size: none
- States: loading only (`role="status" aria-busy`, `animate-pulse`, `motion-reduce:animate-none`)
- Differs from the spec: none.

## RetryButton

- Source: `src/components/load-state/load-state.tsx`
- Size: Button default 40 / 48 (outline)
- Padding / gap: inherited (`px-4 gap-2`)
- Radius / border: `rounded-md border border-input` (outline)
- Text: `text-body-sm font-medium`; label default "Try again"
- Icon size: Spinner `sm` = `size-4` 16px
- States: default; hover `bg-accent`; focus ring; loading (`pending`) `aria-disabled` -> `opacity-50 pointer-events-none` + Spinner "Trying again"; others inherited
- Differs from the spec: none.

## LoadFailed

- Source: `src/components/load-state/load-state.tsx` (uses `ui/alert-banner.tsx`)
- Size: width fills; height from AlertBanner (inherited); retry button 40 / 48
- Padding / gap: inherited from AlertBanner
- Radius / border: inherited
- Text: inherited
- Icon size: inherited
- States: invalid/error banner (inherited); loading via RetryButton `pending`
- Differs from the spec: none in this file.

## DelayedSpinner

- Source: `src/components/load-state/load-state.tsx` (timing in `use-delayed.ts`; uses `ui/spinner.tsx`)
- Size: a reserved square of the spinner size, `size-4` / `size-6` / `size-8` (16 / 24 / 32px), `inline-flex shrink-0`, so nothing moves when it appears
- Padding / gap: none
- Radius / border: none
- Text: none visible (the spinner label is `aria-label`, default "Loading")
- Icon size: Spinner `sm` 16px, `md` 24px, `lg` 32px
- States: hidden for the first 300 ms of a wait; then a Spinner (`role="status"`, `animate-spin motion-reduce:animate-none`) for at least 500 ms; `delayMs` and `minMs` can be set
- Differs from the spec: none.

## OfflineBanner

- Source: `src/components/offline-banner/offline-banner.tsx` (connection from `lib/use-online.ts`, #321); `AppShell` renders it right under the top bar
- Size: full width, `min-h-8` (32px) while shown; nothing (no height) while online
- Padding / gap: `px-[max(var(--page-x),env(safe-area-inset-left))] py-1`, `gap-2`
- Radius / border: none; `border-b`
- Text: `text-caption font-medium`, centred; "You are offline", then "Back online" for 4 s after reconnecting
- Icon size: `OfflineIcon` `size-4` 16px, decorative
- States: online hidden; offline `bg-muted text-foreground`; back online `bg-success text-success-foreground`; announced as a polite status (`role="status"`, always mounted so changes are read)
- Differs from the spec: none.

## UpdatePrompt

- Source: `src/components/update-prompt/update-prompt.tsx` (check in `lib/use-update-check.ts`, #322); `AppShell` renders it under the top bar, after `OfflineBanner`
- Size: full width, content height; nothing while no new version is found
- Padding / gap: `px-[max(var(--page-x),env(safe-area-inset-left))] py-1`, `gap-x-3 gap-y-1`, wraps on a narrow screen
- Radius / border: none; `border-b`
- Text: `text-body-sm`, centred: "A new version is ready"; buttons "Reload" and "Later"
- Icon size: `RetryIcon` `size-4` 16px, decorative; buttons `sm` (40px, 48px on touch)
- States: hidden until the served build id differs from the running one; `bg-primary/10`; polite status (`role="status"`); "Later" hides it for that version; buttons focus and hover as `Button`
- Differs from the spec: none.

## ActivityIndicator

- Source: `src/components/load-state/load-state.tsx` (count in `lib/activity.ts`, fed by `lib/api.ts`, #313); `AppShell` shows it in the top bar after the app icon
- Size: a `DelayedSpinner` `sm`: reserved `size-4` (16px) square
- Padding / gap: none of its own; the top bar's `gap-1` (`gap-2` from 360px)
- Radius / border: none
- Text: none visible; label "Loading" (`aria-label`)
- Icon size: `LoadingIcon` 16px, `text-muted-foreground`
- States: hidden while nothing runs and for the first 300 ms of a wait; then spinning for at least 500 ms; `background` requests are not counted
- Differs from the spec: none.

## Markdown

- Source: `src/components/markdown/markdown.tsx` (parser: parse.ts; syntax: markdown.md)
- Size: width fills container; `break-words`
- Padding / gap: block `gap-3` (12px); list `gap-1 pl-6`; quote `pl-4`; code block `p-3`; inline code `px-1` (no vertical padding); heading `mt-2 first:mt-0`
- Radius / border: quote `border-l-4 border-border`; code block `rounded-md bg-muted`; inline code `rounded-sm bg-muted`; rule `border-border`
- Text: container `text-body` (16px); code `font-mono text-body-sm`; quote `text-muted-foreground`; strong `font-semibold`; headings h2-h4 use the global heading styles (h2 20/24px, h3 18/20, h4 16/18; `headingStart` stops at h4)
- Icon size: none
- States: link default `text-primary underline underline-offset-4`; focus `ring-[3px] ring-ring`; hover none; others none
- Differs from the spec:
  - markdown.tsx:121 link has no hover style; link markup is a copy of `ExternalLink` (external-link.tsx:25) but without the icon: inconsistent look.

## Heatmap

- Source: `src/components/month-calendar/heatmap.tsx` (helper: heatmap-bands.ts)
- Size: cell `size-3.5` 14px (not interactive); weekday row `h-3.5`; month label row `h-5` 20px; grid `w-max`, scrolls sideways in a focusable region
- Padding / gap: figure `gap-2`; grid `gap-2`; cells `gap-1` (4px); weekday column `pt-5 gap-1`; legend `gap-x-3 gap-y-1`, item `gap-1`
- Radius / border: cell `rounded-sm`; region `rounded-md`
- Text: caption `text-body-sm font-medium`; weekday, month and legend `text-meta text-muted-foreground` (12px)
- Icon size: none (14px squares)
- States: shades `bg-accent` (0), `bg-primary/25`, `/50`, `/75`, `bg-primary` (top); region focus `ring-[3px] ring-ring`; others none
- Pickable (`onSelect`, #156): days become `button`s (`aria-pressed` for `selected`, ring `ring-2 ring-foreground`), one tab stop (roving `tabindex`: the picked day, else the last day), arrows move by day and week, Home and End jump to the ends. The day under the pointer or focus is read out in a `text-body-sm` line under the grid (`data-slot="heatmap-readout"`). The scroll region is then not a tab stop.
- Differs from the spec: none for the read-only grid (cells are `role="img"`). Shade 0 `bg-accent` and `bg-primary/25` have low contrast in light mode; the legend carries the meaning. Pickable days are 14px squares, below the 40/48 press size: the grid is dense on purpose (as in a contribution graph); use the MonthCalendar when days must be easy to hit by touch.

## MonthCalendar

- Source: `src/components/month-calendar/month-calendar.tsx`
- Size: day cell `min-h-11` 44px / `pointer-coarse:min-h-12` 48px, `w-full` (7 columns, `table-fixed`); month buttons ghost `icon` 40 / 48
- Padding / gap: root `gap-2`; cell `py-1 gap-1`; `td` `p-1`; header `pb-1`
- Radius / border: cell `rounded-md`; today `ring-1 ring-ring`
- Text: day `text-body-sm`, number `tabular-nums`; month title `text-body-sm font-semibold`; weekday head `text-caption font-medium text-muted-foreground`
- Icon size: ChevronLeft/Right `size-4` 16px (Button default)
- States: default transparent; hover `bg-accent`; focus `ring-[3px] ring-ring`; disabled `opacity-50 cursor-not-allowed`; selected (`aria-pressed`) `bg-primary text-primary-foreground`; today `ring-1 ring-ring`; a day button is named by the full date and what `renderDay` draws ("November 12, 2026 3 entries"); read-only (no `onSelect`) `div role="group"`, out-of-range `opacity-50`
- Differs from the spec: none. Month arrows are 40px on a pointer screen (meets 40, press area 44 not met by the visual box alone; inherited Button icon).

## NavTabs

- Source: `src/components/nav-tabs/nav-tabs.tsx`
- Size: tab `min-h-11` 44px / `pointer-coarse:min-h-12` 48px; width by content, row scrolls sideways (`w-max min-w-full`)
- Padding / gap: tab `px-4`; list `gap-1`
- Radius / border: nav `border-b border-border`; tab `border-b-2 -mb-px`; no radius
- Text: `text-body-sm font-medium whitespace-nowrap`
- Icon size: none
- States: default `border-transparent text-muted-foreground`; hover `text-foreground`; active (current) `border-primary text-foreground`; focus `ring-[3px] ring-ring`; disabled/invalid/loading none
- Differs from the spec: none. Tab height 44px vs `SegmentedControl` item `min-h-10` (40px) / touch `min-h-12` (ui/segmented-control.tsx:39).

## PeriodNav

- Source: `src/components/period-nav/period-nav.tsx` (helper: periods.ts)
- Size: DateStepper icon buttons 40 / 48 and date field `w-52` (208px, ui/date-stepper.tsx:48); Today Button default 40 / 48 (outline)
- Padding / gap: root `flex-col`; row `gap-2`; range line `mt-4 mb-4` (16px); note `ml-2` (8px)
- Radius / border: inherited
- Text: range line `text-meta text-foreground` (12px); note `text-muted-foreground`
- Icon size: inherited from DateStepper (Button svg 16px)
- States: Today `disabled` when `date === today` -> `opacity-50 cursor-not-allowed`; others inherited
- Differs from the spec: none.

## ProgressBar

- Source: `src/components/progress-bar/progress-bar.tsx`
- Size: track `h-2` 8px; width `w-full`
- Padding / gap: `gap-1` (4px) between text row and track; row `gap-3`
- Radius / border: track and fill `rounded-full`
- Text: `text-body-sm`; value `text-muted-foreground tabular-nums`
- Icon size: none
- States: track `bg-accent`; fill `bg-primary`; known width transition (`motion-reduce:transition-none`); indeterminate `w-1/3 animate-pulse` (`motion-reduce:animate-none`); others none
- Differs from the spec: none.

## ResponsiveModal

- Source: `src/components/responsive-modal/responsive-modal.tsx`
- Size: all from `ui/dialog.tsx`: from 640px `sm:max-w-lg` (512px) centered, `max-h-[calc(100dvh-2rem)]`; below 640px sheet at bottom (`max-sm:max-w-none`, `rounded-b-none`) or full (`max-sm:inset-0`); footer Buttons 40 / 48
- Padding / gap: Dialog `p-6` (24px), `gap-4` (16px); header `gap-2`; footer `gap-2`, `flex-col-reverse` mobile, `sm:flex-row sm:justify-end`
- Radius / border: `rounded-lg border`; full layout `rounded-none border-0`
- Text: DialogTitle / DialogDescription (inherited)
- Icon size: close button `size-10` 40px, touch `size-12` 48px (`[&_svg]:size-4` 16px)
- States: open/closed animations (`motion-reduce:animate-none!`); others inherited
- Differs from the spec: none.

## ScoreField

- Source: `src/components/score-field/score-field.tsx` (helper: score-values.ts)
- Size: option `min-h-10 min-w-10` 40px / `pointer-coarse:min-h-12 min-w-12` 48px; Clear Button `size="sm"` 40px / `min-h-12` 48
- Padding / gap: fieldset `gap-2`; row `gap-2`; option `px-3`; legend `mb-1`; hint `gap-4`
- Radius / border: option `rounded-md border border-input bg-background`
- Text: option `text-body-sm font-medium`; legend `text-body-sm font-medium`; hint `text-caption text-muted-foreground`
- Icon size: none
- States: default `bg-background`; hover `bg-accent`; focus `has-focus-visible:ring-[3px] ring-ring`; selected `has-checked:border-primary bg-primary text-primary-foreground`; disabled `has-disabled:opacity-50 cursor-not-allowed`; invalid, loading none; `valueLabels` puts a `text-caption` text under each number, part of the radio's name (#271)
- Differs from the spec:
  - score-field.tsx:53 option label `px-3` vs ToggleChips `px-4`, `rounded-md` vs `rounded-full`: same job (pick a value), different shape.

## SearchDialog

- Source: `src/components/search/search-dialog.tsx` (helpers: search-match.ts, use-search-shortcut.ts)
- Size: Dialog `layout="full"` (full screen below 640px; `sm:top-[20%] sm:translate-y-0`, `sm:max-w-lg` inherited); input `h-10` 40 / `pointer-coarse:h-12` 48; option `min-h-10` 40 / `pointer-coarse:min-h-12` 48; results `max-h-[60dvh]` scrolling
- Padding / gap: input box `px-3 gap-2`; results `gap-3`; group `gap-1`; option `px-3 py-1`; group label `px-2`
- Radius / border: input box `rounded-md border border-input bg-background`, `focus-within:ring-[3px] ring-ring`; option `rounded-md`
- Text: input `text-body` (16px); options `text-body-sm`; snippet and group label `text-caption` (`text-muted-foreground`); empty text `text-body-sm text-muted-foreground`
- Icon size: SearchIcon `size-4` 16px
- States: option default; hover and keyboard-active `bg-accent text-accent-foreground` (mouse move sets active); focus stays in the input (combobox, `aria-activedescendant`); loading `LoadingRegion`; failed `LoadFailed`; empty text; disabled/invalid none
- Leaving: with `guardNavigation` a chosen result closes the search, returns focus, then hands the navigation to the app's guard; without it the result opens at once (#404)
- Differs from the spec:
  - search-dialog.tsx:222-225 option `min-h-10` (40) while ListItem rows are `min-h-11` (44): inconsistent row height (still within the 40 rule).
  - search-dialog.tsx:189 input has `outline-none` and shows its focus ring on the wrapper; fine.
  - Inherited ui/dialog.tsx:73 close button not shown here (`showCloseButton={false}`).

## Table

- Source: `src/components/table/table.tsx` (exports Table, TableCaption, TableHeader, TableBody, TableRow, TableHead, TableCell)
- Size: wrapper `w-full overflow-x-auto`, a focusable `role="region"`; no row height rule (rows about 36px: `py-2` 8px x2 + 20px line)
- Padding / gap: cells `px-3 py-2` (12/8px); caption `px-3 py-2`
- Radius / border: wrapper `rounded-md border border-border`; header `border-b border-border bg-muted`; body `divide-y divide-border`
- Text: table `text-body-sm`; caption `text-left font-medium`; head `font-medium`; numeric `text-right tabular-nums`; align left otherwise
- Icon size: none
- States: wrapper focus `ring-[3px] ring-ring`; sticky first column `sticky left-0 bg-card` (`bg-muted` in thead); hover/selected none (rows not interactive)
- Differs from the spec: none. Row hover is not styled; if rows become clickable they must meet 40/48 heights.

## BulletChart

- Source: `src/components/chart/goal-chart.tsx`
- Use: progress toward one target (savings, a budget): a bar for the value, a line for the target, optional quality bands behind it. It is a `role="meter"` named by the label, with the value (and the band it falls in) spoken. The bands are also listed as text below.
- Size: track `h-6` (24px), bar `h-2`, target line `w-0.5`; width fills the parent
- Padding / gap: `gap-1`; label row `gap-3`
- Radius / border: track `rounded-sm`; bar `rounded-full`; bands split by a `border-background` line
- Text: label and value `text-body-sm` (value `text-muted-foreground tabular-nums`); band list `text-caption`
- Icon size: none
- States: `tone` primary, success, warning or destructive colours the bar; a value past the scale is clamped; no motion
- Differs from the spec: none.

## Gauge

- Source: `src/components/chart/goal-chart.tsx`
- Use: one number against a scale (goal completion, a score), when a half circle reads faster than a bar. Same meter semantics as BulletChart; an optional `target` is a tick across the arc. A progress ring is not built: the Gauge and ProgressBar cover it.
- Size: width fills the parent up to `max-w-60` (240px); the arc is 10 units thick in a 120 by 66 view box
- Padding / gap: `gap-1` between the arc and the caption
- Radius / border: round line caps; track `stroke-accent`, value `stroke-primary` (or the tone)
- Text: value `text-title font-semibold tabular-nums` in the middle; caption `text-body-sm text-muted-foreground`
- Icon size: none
- States: zero draws only the track; a value past the scale is clamped; no motion
- Differs from the spec: none.

## BrushChart

- Source: `src/components/chart/brush-chart.tsx` (helper `brushTotals` in chart-data.ts)
- Use: narrow a bar chart to a period so a list and totals below it follow. The app owns `range` (`{ start, end }` bar positions, both included, or `null` for all) and `onRangeChange`, and filters its own list. Every bar is a `button` with `aria-pressed`: drag across bars, click one, Shift+click to extend, or focus a bar and press Shift with an arrow to extend (a bare arrow moves focus; Escape or the Clear button ends the brush). On a touch screen a swipe scrolls the page; a tap, or Enter on a focused bar, picks one and the next tap extends to it (#356). A status line (`role="status"`) writes the period out ("Mon to Wed: 3 bars, total 60"), so the selection does not depend on colour or on the drag. `showTotal={false}` leaves the sum out ("Mon to Wed: 3 bars") for values that cannot be added; `variant="line"` draws a line through one dot per position (status says "points") and brushes the same way.
- Size: plot `h-48` (192px); bars share the width, `min-w-6` (24px), and each button spans the plot height; with more points than fit (about 11 on a phone) the plot and its labels scroll sideways inside the figure (#357); Clear is a Button `outline`
- Padding / gap: bars `gap-1`; scroll box `px-1 pt-1` for the focus ring; figure `gap-2`; status row `min-h-10`
- Radius / border: bars `rounded-t-sm` inside `rounded-sm` buttons; baseline `border-b border-border`
- Text: caption `text-body-sm font-medium`; bar labels `text-meta text-muted-foreground`, cut with an ellipsis when narrow, and with more than 11 points only every nth one when the text is long; status `text-body-sm tabular-nums`
- Icon size: none
- States: selected bars (or line columns) sit on `bg-accent`; line dots `size-2.5` (10px) `bg-primary` on a 2px `stroke-primary` line; bars outside a range fade to 40 %; focus `ring-[3px] ring-ring`; empty data shows "No data to show."; no motion
- Differs from the spec: none. The bars are narrower than 40px on a phone (24px at least); use fewer bars (weeks, not days) when touch accuracy matters. A pen drags across bars only where the browser does not take it for scrolling (#356).

## DonutChart

- Source: `src/components/chart/share-chart.tsx` (helpers `sliceShares`, `largestRemainder` in chart-data.ts)
- Use: shares of one whole, up to five slices (spending by category). Slices sort largest first; more than `limit` merge into "Other"; zero, negative and missing values are left out; percents add up to exactly 100. The ring is decoration (`aria-hidden`); a list under it names every slice with its value and percent, so colour is not the only signal, and the markers also differ in shape. Total in the middle.
- Size: ring fills the parent up to `max-w-48` (192px), 14 units thick in a 100 unit view box; list `gap-1`
- Padding / gap: figure `gap-3`
- Radius / border: slices are arcs with a thin gap between them; track `stroke-accent`
- Text: caption `text-body-sm font-medium`; total `text-title font-semibold tabular-nums` with "Total" in `text-caption`; list `text-body-sm`, values `text-muted-foreground tabular-nums`
- Icon size: none
- States: none; empty data shows "No data to show."; no motion
- Differs from the spec: none. Use WaffleChart when exact percents matter more than the look.

## WaffleChart

- Source: `src/components/chart/share-chart.tsx`
- Use: the same data as DonutChart as 100 squares, one per percent, so a slice's squares are its percent. Same list under it.
- Size: grid fills the parent up to `max-w-60` (240px), 10 columns, squares `aspect-square`
- Padding / gap: grid `gap-1`; figure `gap-3`
- Radius / border: squares rounded, square or `rounded-sm` by slice
- Text: as DonutChart
- Icon size: none
- States: none; empty data shows "No data to show."

## WaterfallChart

- Source: `src/components/chart/money-chart.tsx` (helper `waterfallBars` in chart-data.ts)
- Use: how a start value becomes an end value through gains and losses (a month's cash flow). A step has a `value` (negative for a loss); a `total` step is a subtotal or the end and stands on zero. The drawing is hidden from screen readers and the same numbers are a table (step, change, running total). Each step shows its sign under the bar, so green and red are not the only signal.
- Size: plot `192px` tall; columns `w-12` (48px), the plot scrolls sideways in its frame; axis labels at the top and bottom of the value range
- Padding / gap: columns `gap-2`; bars `inset-x-1`; figure `gap-2`
- Radius / border: bars `rounded-sm`, at least 2px tall; baseline `border-b border-border`
- Text: caption `text-body-sm font-medium`; values and labels `text-meta` (12px); key line `text-meta text-muted-foreground`
- Icon size: none
- States: gain `bg-success`, loss `bg-destructive`, total `bg-primary`; empty data shows "No data to show."; no motion
- Differs from the spec: none.

## CandlestickChart

- Source: `src/components/chart/money-chart.tsx`
- Use: price history per period with open, high, low and close (mock-trading). The price axis spans the lows to the highs with 5 % padding, not from zero. Rows that are not numbers, or whose high is below the low, are left out. A candle that closed up (close at or above open) is hollow and green; one that closed down is filled and red; the thin line is the high and the low. The same values are a table.
- Size: plot `192px` tall; columns `w-10` (40px), scrolls sideways; body at least 2px tall, wick `w-px`
- Padding / gap: columns `gap-2`; body `inset-x-1`
- Radius / border: body `rounded-sm border-2`
- Text: as WaterfallChart
- Icon size: none
- States: up `border-success bg-background`, down `border-destructive bg-destructive`; empty data shows "No data to show."; no motion
- Differs from the spec: none.

## DataTable

- Source: `src/components/table/data-table.tsx` (exports DataTable, Pagination; the logic is in `data-table-model.ts`)
- Use: rows that people look up or compare. Sorting is a header button with `aria-sort`; the filter box searches every column that has a `value`; the Columns list hides columns (the first never); rows page client-side (`pageSize`, 0 for no paging); `phone="cards"` shows cards below 640px with a Sort by list. A table of a few fixed rows stays a plain Table. `selectable` adds a checkbox column: the header checkbox selects (and mixes) the rows of the current page, the selection is kept by `rowKey` across sorting, filtering and paging, and a bulk bar (`role="region"`, "N selected", Select all N rows, Clear selection, plus the `bulkActions` you pass) shows while rows are selected. Control it with `selected` and `onSelectedChange`.
- Size: toolbar controls 40px (48px on touch); header sort buttons `min-h-10` (`pointer-coarse:min-h-12`); the table is the Table wrapper
- Padding / gap: root `gap-3`; toolbar `gap-3`; cards `p-3` with `gap-3` between
- Radius / border: as Table; cards `rounded-md border border-border`; the Columns list `rounded-md border bg-popover shadow-md`
- Text: `text-body-sm`; count `text-caption text-foreground`; empty message `text-body-sm text-muted-foreground`
- Icon size: `ICON_SIZE.inline` (16px, `size-4`): sort, search, filter
- States: the sorted header shows its direction in `aria-sort` and a darker icon; the count is a `role="status"` live region; an empty result shows the empty message instead of the table
- Differs from the spec: none. The Columns list is a `details` disclosure, not a menu, so it works without extra focus handling.

## Pagination

- Source: `src/components/table/data-table.tsx`
- Use: Previous and Next with "Page X of Y"; DataTable uses it, and a screen with server-side paging can use it on its own.
- Size: buttons `sm` 40px (48px on touch); `nav` with `aria-label="Pagination"`; the position text is `aria-live="polite"`
- Padding / gap, text: `gap-2`, `text-body-sm`; the position is `text-muted-foreground`
- Icon size: `size-4` 16px (Previous and Next icons)
- States: Previous disabled on page 1, Next on the last page
- Differs from the spec: none.

## QuickDateChips

- Source: `src/components/ui/quick-date-chips.tsx` (range helpers in `date-range.ts`)
- Use: one-tap dates and periods: Today, Yesterday, Last 7 days, This month, Last month. A chip for a single day passes the same day as `from` and `to`.
- Size: `Button` `sm` 40px (48px on touch); width by content, wraps
- Padding / gap: `gap-2`
- Radius / border: as Button (`outline`; `default` when it equals the value)
- Text: Button `text-body-sm font-medium`
- Icon size: none
- States: pressed (`aria-pressed`, filled) while the value equals the chip; disabled when the range does not fit `min`/`max`; group named by `label`
- Differs from the spec: none.

## DateRangeField

- Source: `src/components/ui/date-range-field.tsx`
- Use: a period with a start and an end date; optional quick chips (`presets`). Built from two DateFields, so see DateField for the fields.
- Size: two fields side by side from 640px, stacked below; each field 40px (48px on touch)
- Padding / gap: `gap-2`; legend `mb-2`
- Radius / border: as Input
- Text: legend `text-body-sm font-medium`; problem text `text-caption font-semibold text-destructive`
- Icon size: Button icon `size-4` (calendar), from DateField
- States: an end before the start shows the problem in a `role="alert"` paragraph and sets `aria-invalid` and `aria-describedby` on the end field; each calendar stops at the other end
- Differs from the spec: none.

## MonthField

- Source: `src/components/ui/month-field.tsx`
- Use: a month as `YYYY-MM` for monthly summaries and statements: a text field plus a popover with a year header and 12 months.
- Size: row as DateField; month buttons `sm` 40px (48px on touch) in `grid-cols-3 gap-1`; year buttons `icon` 40px (48px)
- Padding / gap: popover `p-3`; header `mb-2`; footer `mt-2`
- Radius / border: popover `rounded-md border bg-popover shadow-md`
- Text: year `text-body-sm font-medium`; months are Buttons; the full month name is the accessible name
- Icon size: Button icon `size-4` (calendar, previous, next)
- States: selected month `aria-pressed`; this month `aria-current="date"` and underlined; months and years outside `min`/`max` disabled; Clear hidden when `required`
- Differs from the spec: none. The month grid is a group of buttons, not a roving-tabindex grid.

## MaskedInput

- Source: `src/components/ui/masked-input.tsx` (text helpers in `input-mask.ts`)
- Use: an amount, weight or distance typed as digits that shows thousands separators and a unit while you type. The kept value is plain text (`1250000`, `72.5`). Use NumberInput when the value is stepped with − and + buttons.
- Size: as Input: 40px (48px on touch), width fills its container
- Padding / gap: Input padding; `pl-8` with a prefix and `pr-14` with a unit so the text never runs under them
- Radius / border: as Input
- Text: `tabular-nums`; prefix and unit `text-body-sm text-muted-foreground`
- Icon size: none
- States: as Input; `aria-invalid` and `aria-describedby` pass through; the unit is added to the accessible description; the prefix is decoration (`aria-hidden`)
- Differs from the spec: none. Numeric keypad on phones (`inputmode` numeric, or decimal with `decimals`).

## RadioGroup

- Source: `src/components/ui/radio-group.tsx` (exports RadioGroup, RadioGroupItem, RadioOption, RadioCard)
- Use: pick one of 2 to 5 visible options that people compare. More options: NativeSelect or Select; options that change the view of a list: SegmentedControl. Arrow keys move the choice; name the group with `aria-label`.
- Size: the circle is 16px with a 44px press area (`after:-inset-[15px]`); RadioOption text `text-body-sm`
- Padding / gap: group `gap-3`; option `gap-3`; label and description `gap-1`
- Radius / border: circle `rounded-full border border-input`; checked `border-primary` with a 8px primary dot (`RadioDotIcon`)
- Text: label `font-medium`; description `text-muted-foreground`
- Icon size: dot `size-2` (8px) inside the circle
- States: checked, focus ring `ring-[3px] ring-ring`, disabled muted text with `cursor-not-allowed` (the circle `opacity-50`), `aria-invalid`
- Differs from the spec: none.

## RadioCard

- Source: `src/components/ui/radio-group.tsx`
- Use: the same choice as RadioGroup, shown as a card with a short description, for options that need a sentence each (a plan, a delivery method). The whole card is the press area.
- Size: card `min-h-12` (48px), width fills the group
- Padding / gap: `p-4`, `gap-3`
- Radius / border: `rounded-md border border-border`; chosen `border-primary` with a 1px primary ring (no tint, so the muted description keeps its contrast)
- Text: as RadioGroup
- Icon size: as RadioGroup
- States: hover `bg-accent`; focus ring on the card (`has-[:focus-visible]`); disabled muted text
- Differs from the spec: none.

## Slider

- Source: `src/components/ui/slider.tsx`
- Use: an approximate value on a scale. One value is a slider; two values are a range slider whose thumbs cannot cross. When the exact number matters use NumberInput or MaskedInput. The value is also shown as text beside the label.
- Size: track `h-1.5` (6px) in a 20px high row; thumbs `size-5` (20px) with a 44px press area (`after:-inset-3`)
- Padding / gap: field `gap-2`
- Radius / border: track and range `rounded-full`; thumb `rounded-full border border-primary bg-background`
- Text: label `font-medium`; the value `tabular-nums text-muted-foreground` in an `output`
- Icon size: none
- States: focus ring on the thumb; disabled `opacity-50`; keys: arrows (1 step), Page Up and Page Down (10 steps), Home and End. Thumbs are named `<label>` or `<label> minimum` and `<label> maximum`, with `aria-valuetext` from `format`.
- Differs from the spec: none.

## ToggleChips

- Source: `src/components/toggle-chips/toggle-chips.tsx`
- Size: chip `min-h-10` 40px / `pointer-coarse:min-h-12` 48px; width by content
- Padding / gap: chip `px-4`; group `flex-wrap gap-2`
- Radius / border: `rounded-full border border-input bg-background`
- Text: `text-body-sm font-medium`
- Icon size: none
- States: default `bg-background`; hover `bg-accent text-accent-foreground`; focus `ring-[3px] ring-ring`; selected `data-[state=on]:border-primary bg-primary text-primary-foreground`; disabled `opacity-50 cursor-not-allowed`; invalid, loading none
- Differs from the spec: none. Pill shape `rounded-full` differs from `rounded-md` of Button, FileField and ScoreField options.

## SuggestedPrompts

- Source: `src/components/ai-assist/suggested-prompts.tsx`
- Size: each button at least 40px tall (48px on touch), as wide as its text
- Padding / gap: `px-4`; `gap-2`, wrapping
- Radius / border: `rounded-full border border-input`
- Text: `text-body-sm`
- Icon size: none
- States: hover `bg-accent`; focus ring `ring-[3px] ring-ring`; pointer cursor; disabled/invalid/loading none
- Differs from the spec: none.

## ContextPills

- Source: `src/components/ai-assist/context-pills.tsx`
- Size: a pill is about 28px tall; the remove button is 24px with a 44px press area (`after:-inset-2.5`)
- Padding / gap: label `py-1 pl-3` (`pr-3` without a remove button); `gap-2`, wrapping
- Radius / border: `rounded-full border bg-muted/40`
- Text: `text-caption`
- Icon size: the close icon 12px (`size-3`)
- States: hover `bg-accent` on the remove button; focus ring; pointer cursor; an empty list draws nothing; disabled/invalid/loading none
- Differs from the spec: none.

## ResponseFeedback

- Source: `src/components/ai-assist/response-feedback.tsx`
- Size: two icon Buttons (40px, 48px on touch)
- Padding / gap: `gap-1`
- Radius / border: inherited from Button `ghost`
- Text: none (the buttons are named by `aria-label`)
- Icon size: 16px
- States: `aria-pressed` on the chosen button with `bg-accent`; a second press clears it; focus ring and pointer cursor from Button; disabled/invalid/loading none
- Differs from the spec: none.

## RegenerateResponse

- Source: `src/components/ai-assist/regenerate-response.tsx`
- Size: Button `sm` (40px, 48px on touch)
- Padding / gap: inherited from Button; icon and text `gap-2`
- Radius / border: inherited from Button `ghost`
- Text: `text-body-sm font-medium`
- Icon size: 16px; spins only with `motion-safe` while busy
- States: `busy` sets `aria-disabled`, changes the text to "Regenerating" and ignores presses; focus ring and pointer cursor from Button; disabled/invalid none
- Differs from the spec: none.

## AgentSteps

- Source: `src/components/ai-agent/agent-steps.tsx`
- Size: by its container
- Padding / gap: steps `gap-2`; icon column 16px, then `gap-x-2`
- Radius / border: none
- Text: label `text-body-sm font-medium`; state `text-caption text-muted-foreground`; detail `text-body-sm text-muted-foreground`; summary `text-caption`
- Icon size: 16px (`size-4`)
- States: pending, running (spins only with `motion-safe`), done `text-success`, failed `text-destructive`, refused; every state is also in words; the summary is a polite status region; disabled/invalid none
- Differs from the spec: none.

## ToolApproval

- Source: `src/components/ai-agent/tool-approval.tsx`
- Size: by its container
- Padding / gap: `p-3`, `gap-3`; change list `p-2`, `gap-x-3 gap-y-1`; buttons `gap-2`
- Radius / border: `rounded-lg border`; `destructive` uses `border-destructive/50`; change list `rounded-md bg-muted/40`
- Text: title `text-body-sm font-medium`; summary and changes `text-body-sm`; outcome `text-caption`
- Icon size: none
- States: `waiting` shows Allow and Refuse (Button `sm`, 40px, 48px on touch) and focuses Allow, or Refuse when `destructive`; focus stays in a text field in use and the request is announced (`role="alert"`); `approved` and `refused` replace them with a status line; `destructive` makes Allow a destructive button; Escape is not an answer; disabled/invalid/loading none
- Differs from the spec: none.

## SearchSuggestions

- Source: `src/components/search-assist/search-suggestions.tsx`
- Size: each row at least 40px tall (48px on touch), full width
- Padding / gap: row `px-3`, icon and text `gap-3`
- Radius / border: row `rounded-md`
- Text: `text-body-sm`; matched words `font-semibold`
- Icon size: 16px (`size-4`)
- States: hover `bg-accent`; focus ring `ring-[3px] ring-ring`; pointer cursor; Up, Down, Home and End move focus; empty shows `emptyMessage` in `text-body-sm text-muted-foreground`; disabled/invalid/loading none
- Differs from the spec: none.

## RecentSearches

- Source: `src/components/search-assist/recent-searches.tsx`
- Size: row at least 40px tall (48px on touch); the remove button is an icon Button (40px, 48px on touch)
- Padding / gap: title row `px-3`; row `px-3`, icon and text `gap-3`; `gap-1` between title and list
- Radius / border: row `rounded-md`
- Text: title `text-caption font-medium text-muted-foreground`; row `text-body-sm`, truncated
- Icon size: 16px
- States: hover `bg-accent`; focus ring; pointer cursor; arrow keys move focus; an empty list draws nothing; disabled/invalid/loading none
- Differs from the spec: none.

## SearchTermHighlight

- Source: `src/components/search-assist/search-term-highlight.tsx` (helper `splitByTerms`)
- Size: inline with the text
- Padding / gap: none
- Radius / border: `rounded-sm`
- Text: inherited; the match is `font-semibold text-foreground` on `bg-warning/30`
- Icon size: none
- States: matches are `<mark>` elements, so the highlight is not colour only; no hover, focus or animation (not interactive); disabled/invalid/loading none
- Differs from the spec: none.

## FilterChip

- Source: `src/components/search-filter/filter-chip.tsx`
- Size: about 32px tall; the remove button is 24px with a 44px press area (`after:-inset-2.5`)
- Padding / gap: label `py-1 pl-3`; remove button `mx-1`
- Radius / border: `rounded-full border bg-secondary`
- Text: `text-body-sm text-secondary-foreground`
- Icon size: the close icon 12px (`size-3`)
- States: hover `bg-accent` on the remove button; focus ring `ring-[3px] ring-ring`; pointer cursor; disabled/invalid/loading none
- Differs from the spec: none.

## SearchFilters

- Source: `src/components/search-filter/search-filters.tsx`
- Size: by its container
- Padding / gap: groups `gap-3`; group name and chips `gap-2`; active chips `gap-2`, wrapping
- Radius / border: inherited from ToggleChips and FilterChip
- Text: group name `text-body-sm font-medium`
- Icon size: inherited from FilterChip
- States: ToggleChips `multiple` per group (pressed chips are `aria-pressed`); the "Active filters" list is drawn only when a filter is on; "Clear all" is a Button `sm` ghost; disabled/invalid/loading none
- Differs from the spec: none.

## SearchSort

- Source: `src/components/search-filter/search-sort.tsx`
- Size: full width, `sm:w-52`; the select 40px tall (48px on touch)
- Padding / gap: label and select `gap-2`
- Radius / border: inherited from NativeSelect
- Text: label `text-body-sm font-medium`
- Icon size: 16px chevron from NativeSelect
- States: native select (focus ring and pointer cursor from NativeSelect); disabled/invalid/loading none
- Differs from the spec: none.

## SearchScopeTabs

- Source: `src/components/search-filter/search-scope-tabs.tsx`
- Size: tabs at least 44px tall (48px on touch); the row scrolls sideways when it is wider than its container
- Padding / gap: tab `px-4`, label and count `gap-2`; tabs `gap-1`; list and status `gap-1`
- Radius / border: a bottom border on the list; the chosen tab has a `border-b-2 border-primary`; the count is `rounded-full bg-muted`
- Text: tab `text-body-sm font-medium`; count `text-caption text-foreground`
- Icon size: none
- States: role `tablist` and `tab` with `aria-selected`; only the chosen tab is in the tab order; arrows, Home and End choose and focus a tab; focus ring `ring-[3px]`; a polite status names the chosen scope and its count; disabled/invalid none
- Differs from the spec: none.

## VersionHistory

- Source: `src/components/edit-history/version-history.tsx`
- Size: full width; rows at least as tall as their text, with 44px buttons on touch
- Padding / gap: row `px-3 py-2`, `gap-x-3 gap-y-1`; section `gap-2`
- Radius / border: list `rounded-md border` with `divide-y`
- Text: heading and time `text-body-sm font-medium`; summary `text-caption text-muted-foreground`, wraps anywhere
- Icon size: none
- States: the current version carries a "Current version" badge and no buttons; other rows have Restore (and View when `onView` is set), each named with its time; `busyId` disables that Restore; an empty list says "No earlier versions yet."
- Differs from the spec: none.

## EditConflictNotice

- Source: `src/components/edit-history/edit-conflict-notice.tsx`
- Size: full width; wraps its two buttons under the text on a phone
- Padding / gap: from AlertBanner; buttons `gap-2`
- Radius / border: from AlertBanner (destructive tint with a left edge)
- Text: `text-body-sm`, foreground colour
- Icon size: none
- States: role `alert` (read at once); "Load their version" and "Keep mine and overwrite" are both disabled while `busy`; nothing runs until one is pressed
- Differs from the spec: none.

## FeedbackButton

- Source: `src/components/feedback-button/feedback-button.tsx`
- Size: the button is a normal `Button` (40px, 48px on touch); the dialog is the standard `DialogContent` width
- Padding / gap: form `gap-4`; label and field `gap-2`
- Radius / border: from Button, Dialog, SegmentedControl and Textarea
- Text: message and status `text-body-sm`; counter `text-caption`; failure `text-body-sm font-medium` destructive
- Icon size: none
- States: Send is `aria-disabled` until the message has text and is within 2000 characters, and while sending (with a Spinner named "Sending"); a sent message shows `role="status"` and a Done button; a failure shows `role="alert"` and keeps the form; the form is empty again after a sent message when reopened
- Differs from the spec: none.

## ChatInterface

- Source: `src/components/ai-chat/chat-interface.tsx`
- Size: message bubble at most 85% of the list width; the list scrolls inside the height its container gives
- Padding / gap: bubble `px-3 py-2`; list `gap-4`; name and bubble `gap-1`
- Radius / border: bubble `rounded-lg`; the assistant bubble has a border and `bg-muted/40`, the owner bubble is `bg-primary`
- Text: sender name `text-caption text-muted-foreground`; message `text-body-sm`
- Icon size: none
- States: role `log` with `aria-live="polite"`; follows the newest text unless scrolled up more than 48px; `streaming` puts a caret on the last assistant message; `thinking` shows ThinkingIndicator; empty shows the `empty` content; disabled/invalid none
- Differs from the spec: none.

## StreamingText

- Source: `src/components/ai-chat/streaming-text.tsx`
- Size: by its container
- Padding / gap: none
- Radius / border: none
- Text: `text-body-sm`, line breaks kept (`whitespace-pre-wrap`)
- Icon size: none (the caret is 2px wide and 1em tall)
- States: `streaming` adds the caret and `aria-busy`; the caret pulses only with `motion-safe`; disabled/invalid none
- Differs from the spec: none.

## ThinkingIndicator

- Source: `src/components/ai-chat/thinking-indicator.tsx`
- Size: three dots of 6px (`size-1.5`) and the label
- Padding / gap: dots `gap-1`; dots and label `gap-2`
- Radius / border: dots are round
- Text: `text-body-sm text-muted-foreground`
- Icon size: none
- States: role `status` with the label in words; the dots pulse only with `motion-safe`; disabled/invalid none
- Differs from the spec: none.

## PromptInput

- Source: `src/components/ai-chat/prompt-input.tsx`
- Size: the Textarea (2 rows, grows with its text, 40px minimum, 48px on touch) and a Button `icon` (40px, 48px on touch) or a Button `sm` for Stop
- Padding / gap: `gap-2`, aligned to the bottom edge
- Radius / border: inherited from Textarea and Button
- Text: inherited `text-body-sm`
- Icon size: the send icon 16px
- States: Enter sends, Shift+Enter adds a line, Enter while an input method composes only confirms; empty text is not sent; `busy` with `onStop` turns Send into Stop; `busy` without it keeps Send inert (`aria-disabled`); `disabled` disables the field; focus ring from the controls
- Differs from the spec: none.

## VirtualizedList

- Source: `src/components/long-list/virtualized-list.tsx`
- Size: the `height` the screen gives (a fixed value in px); every row `rowHeight` px (use 44 or more on touch)
- Padding / gap: none; the row content sets its own padding
- Radius / border: `rounded-md border`
- Text: set by the row content
- Icon size: none
- States: a focusable scroll region (focus ring `ring-[3px] ring-ring`) that the keyboard scrolls; drawn rows have `aria-posinset` and `aria-setsize`; empty draws no rows; disabled/invalid/loading none
- Differs from the spec: none.

## InfiniteScroll

- Source: `src/components/long-list/infinite-scroll.tsx`
- Size: by its container
- Padding / gap: the LoadMore under the rows has `py-4`
- Radius / border: none
- Text: set by the rows; the LoadMore text is `text-body-sm`
- Icon size: none (the spinner is in LoadMore)
- States: the marker calls `onLoadMore` when it comes within `rootMargin` (200px); no call while loading or after an error; without IntersectionObserver only the button loads; disabled/invalid none
- Differs from the spec: none.

## LoadMore

- Source: `src/components/long-list/load-more.tsx`
- Size: a Button (40px, 48px on touch)
- Padding / gap: `gap-2` between the message and the button
- Radius / border: inherited from Button `outline`
- Text: `text-body-sm`; the error is `text-destructive`, the finished line `text-muted-foreground`
- Icon size: Spinner `sm` (16px), spins only with `motion-safe`
- States: more rows ("Load more"), loading (`aria-disabled`, "Loading", presses ignored), failed (an alert and "Try again"), finished (a status line "All N loaded"); focus ring and pointer cursor from Button
- Differs from the spec: none.

## SwipeToDelete

- Source: `src/components/touch-actions/swipe-to-delete.tsx`
- Size: the row's own height; the Delete button is 88px wide and as tall as the row (at least 44px with the row content)
- Padding / gap: button icon and text `gap-2`; the row content sets its own padding
- Radius / border: none (the list draws the borders)
- Text: button `text-body-sm font-medium text-destructive-foreground` on `bg-destructive`
- Icon size: 16px
- States: the row slides by up to 88px (`translateX`, no transition while dragging or with reduced motion); a drag past half keeps it open; focusing the button opens it; with `hasOwnDelete` (a row that shows its own Delete) the button is `inert` while the row is closed; pointer cursor and an inset focus ring on the button; disabled/invalid/loading none
- Differs from the spec: none.

## PullToRefresh

- Source: `src/components/touch-actions/pull-to-refresh.tsx`
- Size: by its container; the status area grows with the pull (up to 96px) and is 32px while refreshing
- Padding / gap: status icon and text `gap-2`
- Radius / border: none
- Text: status `text-caption text-muted-foreground`; the Refresh button `text-body-sm`
- Icon size: 16px; spins only with `motion-safe` while refreshing
- States: idle, pulling, ready (past 64px), refreshing (a promise from `onRefresh`); touch only, from the top of the nearest scroll area or the page; a downward pull is kept from the browser, an upward or sideways drag is not (#353); the "Refresh" button is hidden until it has focus (40px tall, focus ring from the browser's default plus `border`); disabled/invalid none
- Differs from the spec: none.

## SessionTimeoutWarning

- Source: `src/components/session-timeout/session-timeout-warning.tsx` (the timing is `use-session-timeout.ts`, #324)
- Size, padding, radius: the `Dialog` box (`max-w-lg`, `p-6`, `gap-4`, `rounded-lg`)
- Text: title "Your session is about to end" (`text-title`); description `text-body-sm text-muted-foreground`; countdown `m:ss` in `text-title tabular-nums` (`aria-hidden`); failure `text-body-sm text-destructive`
- Icon size: none (a `Spinner` `sm` while "Stay signed in" runs)
- States: hidden until `warnBeforeMs` (default 2 minutes) before `expiresAt`; then a modal dialog with the countdown, "Stay signed in" (calls `onExtend`; `aria-disabled` and `aria-busy` while it runs; a failure shows "Could not extend the session. Try again." with `role="alert"`) and "Sign out" (only with `onSignOut`); a polite `sr-only` status says "Your session ends in 2 minutes." and changes once a minute; Escape and an outside click do not close it; it closes when `expiresAt` moves later; at the end it renders `SessionExpired`; buttons 40 / 48px; disabled/invalid none

## RelativeTime

- Source: `src/components/relative-time/relative-time.tsx`
- Size: inline, the height of its text
- Padding / gap: none
- Radius / border: none
- Text: inherits from its context; the tooltip is `text-caption` (12px)
- Icon size: none
- States: a `<time>` with `dateTime` (ISO) showing `formatRelative`, refreshed every minute; pointer hover shows the full date and time in a Tooltip (not a tab stop; screen readers get the full date in `sr-only` text); an unreadable date renders nothing; disabled/invalid none
- Differs from the spec: none.

# Differences still open

The kit now follows the spec except for the places below. Everything else that the first version of this page listed (heights, press areas, cursors, type scale tokens, raw colors and sizes, focus and invalid looks, text size on touch, titles, `StatCard`) was fixed in #69, and `AppShell` in #99.

| Where                                    | Difference                                                                           | Why it is open                                                                                                    |
| ---------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `Badge` as a link                        | The press area is about 30px tall                                                    | `overflow-hidden` clips an enlarged hit area; a link badge needs a different shape, not a class                   |
| `Button`, `NumberInput`, `ConfirmDialog` | `aria-disabled:pointer-events-none` hides the `cursor-not-allowed` look              | Removing it lets a click reach an `aria-disabled` button; the handlers rely on it                                 |
| `DropdownMenuItem` disabled              | `pointer-events-none` hides the `cursor-not-allowed` look                            | Same reason; Radix sets it                                                                                        |
| `Toaster`                                | Font size, radius and button sizes come from the sonner package                      | Not controlled here; check against the 12px and 40px rules when sonner is updated                                 |
| Docs                                     | `docs/design-tokens.md` says touch targets are 44px, the rules say 48px for controls | The text is generated from `tokens/tokens.json` (`touchTarget`, the press area), so it stays true for press areas |

# Values that changed the look (confirmed)

The user confirmed these on 2026-11-28 (option A) and #69 applied them.

| #   | Change                                                                              | Before                                         | Now                                                        |
| --- | ----------------------------------------------------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------- |
| 1   | Button `sm` height, pointer                                                         | 36px                                           | 40px                                                       |
| 2   | SegmentedControl item height, pointer / touch                                       | 32px / 44px (group 40px)                       | 40px / 48px (group 48px / 56px)                            |
| 3   | Menu, select and combobox row height, pointer / touch                               | about 32px / 44px                              | 40px / 48px                                                |
| 4   | Dialog, Drawer, Sheet close button, pointer / touch                                 | 32px / 44px                                    | 40px / 48px                                                |
| 5   | AppShell menu item, pointer / touch                                                 | 36px / 44px                                    | 40px / 48px (#99)                                          |
| 6   | Focus ring on Switch and SegmentedControl                                           | `ring-ring` full strength                      | the same ring as every control                             |
| 7   | Invalid look on Select, Checkbox, Switch                                            | border only or none                            | border plus the invalid ring                               |
| 8   | DateField disabled cell                                                             | `opacity-40`                                   | `opacity-50`                                               |
| 9   | Text size on touch from 768px: Input, Textarea, NativeSelect, NumberInput, Combobox | 14px                                           | 16px                                                       |
| 10  | Select trigger text below 768px                                                     | 14px                                           | 16px                                                       |
| 11  | DialogTitle, CardTitle, DrawerTitle, SheetTitle                                     | 18px, 18/20px, 20/24px, 20/24px by inheritance | `text-title`: 16px, 18px from md                           |
| 12  | StatCard value                                                                      | 24px, 30px from xl                             | `text-stat`: 24px, 30px from md (type tokens switch at md) |

New tokens in `@sirloinbh/design-tokens`: colors `destructive-foreground` and `overlay`; text styles `text-stat` and `text-title`. A `--control-height` token was not added: the 40px and 48px heights stay as `h-10` and `pointer-coarse:min-h-12`. No new package.

The user confirmed these on 2026-11-29 and #108 applied them: every half-step padding, margin and gap rounds up to the next 4px step, except inline code, which drops its 2px.

| #   | Change                                                            | Before                    | Now                                 |
| --- | ----------------------------------------------------------------- | ------------------------- | ----------------------------------- |
| 13  | Label to control in ListToolbar, Textarea to its counter          | `gap-1.5` 6px             | `gap-2` 8px                         |
| 14  | Heatmap cell gap and weekday column gap                           | `gap-1` 2px               | `gap-1` 4px (the grid is wider)     |
| 15  | MonthCalendar day cell: inner gap, `td` padding                   | `gap-1`, `p-0.5` 2px      | `gap-1`, `p-1` 4px                  |
| 16  | Markdown inline code vertical padding                             | `py-0.5` 2px              | none                                |
| 17  | Badge vertical padding (height)                                   | `py-0.5` 2px (about 26px) | `py-1` 4px (about 30px)             |
| 18  | Button `sm` gap and svg-only side padding                         | `gap-1.5` 6px, `px-2.5`   | `gap-2` 8px, `px-3` 12px            |
| 19  | CardHeader, DrawerHeader, SheetHeader gap                         | `gap-1.5` 6px             | `gap-2` 8px                         |
| 20  | Menu, select and combobox rows and group labels, vertical padding | `py-1.5` 6px              | `py-2` 8px (group labels 36px tall) |
| 21  | StatCard icon box padding and unit margin                         | `p-1.5`, `ml-1.5` 6px     | `p-2`, `ml-2` 8px                   |

# Coverage check

`scripts/ui-spec-coverage.mjs`, run by `npm run test` (`scripts/test/ui-spec-coverage.test.mjs`), fails when a `.tsx` file under `src/components/` that exports a component has no `Source: \`path\`` line in this page, or when one of its exported components (a PascalCase export) is not named here. Add the section in the same pull request as the component.
