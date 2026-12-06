# UI Pattern Atlas map (#128)

Source: [UI Pattern Atlas](https://ui-pattern-atlas.pages.dev/) (React, TypeScript, Tailwind). This file records only each pattern's name, category, our decision and a reason; it copies none of the site's text or code. Read on 2026-12-04 from the site's sitemap and its page data.

- **Counts.** The site lists 445 pattern pages in 35 categories (the epic quoted 362 patterns in 40 categories; the site has grown since). It has 11 more categories of reference material (Laws of UX, cognitive biases, habit and motivation, pricing psychology, dark patterns, design foundations, spacing, design style, typography style, icon names, UX research). Those are guidance, not components, and are out of this map; the selection rules (#129) may use them.
- **Decisions.** **have**: a kit component already covers it (named). **build**: a card builds it (the card number). **skip**: not needed by these apps now, with the reason. `#186` is a card this map added under the input epic #120.
- **Totals.** have 142, build 45, skip 258.
- A skip is not a ban: reopen it when an app needs the pattern, and move it to build with a card.

The kit's components are in [ui-components.md](ui-components.md); the cards belong to the epics #117 to #127.

## Overlay (`overlay`, 15)

| Slug                       | Pattern                  | Decision | Kit component or card             | Reason                                                                       |
| -------------------------- | ------------------------ | -------- | --------------------------------- | ---------------------------------------------------------------------------- |
| `drawer`                   | Drawer                   | have     | ui/drawer, ui/sheet               | In the kit                                                                   |
| `modal-dialog`             | Modal Dialog             | have     | ui/dialog, responsive-modal       | In the kit                                                                   |
| `popover`                  | Popover                  | have     | ui/popover                        | Shared popover                                                               |
| `tooltip`                  | Tooltip                  | have     | ui/tooltip                        | Shared tooltip                                                               |
| `bottom-sheet`             | Bottom Sheet             | build    | #134                              | ui/drawer is the draggable sheet; the card adds the phone and desktop switch |
| `dropdown-menu`            | Dropdown Menu            | have     | ui/dropdown-menu                  | In the kit                                                                   |
| `alert-dialog`             | Alert Dialog             | have     | ui/confirm-dialog                 | In the kit                                                                   |
| `context-menu`             | Context Menu             | have     | ui/context-menu                   | Right click or long press menu                                               |
| `command-palette`          | Command Palette          | build    | #135                              | The app search dialog grows into a palette                                   |
| `hover-card`               | Hover Card               | have     | ui/hover-card                     | Pointer-only preview                                                         |
| `confirmation-dialog`      | Confirmation Dialog      | have     | ui/confirm-dialog, confirm-delete | In the kit                                                                   |
| `keyboard-shortcuts-modal` | Keyboard Shortcuts Modal | build    | #135                              | Shortcut help for the palette                                                |
| `dim`                      | Dim                      | skip     | -                                 | Part of dialog and sheet, not a pattern to pick                              |
| `blur`                     | Blur                     | skip     | -                                 | Decorative backdrop effect                                                   |
| `popup`                    | Non-modal Popup          | skip     | -                                 | Replaced by dialog and sheet                                                 |

## Cards and gallery (`card-gallery`, 12)

| Slug                  | Pattern             | Decision | Kit component or card | Reason                                                               |
| --------------------- | ------------------- | -------- | --------------------- | -------------------------------------------------------------------- |
| `image-hotspots`      | Image Hotspots      | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |
| `card`                | Card                | have     | ui/card               | In the kit                                                           |
| `carousel`            | Carousel            | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |
| `image-gallery`       | Image Gallery       | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |
| `lightbox`            | Lightbox            | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |
| `masonry-grid`        | Masonry Grid        | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |
| `before-after-slider` | Before/After Slider | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |
| `stories`             | Stories             | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |
| `ken-burns`           | Ken Burns Effect    | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |
| `image-magnifier`     | Image Magnifier     | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |
| `image-accordion`     | Image Accordion     | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |
| `halftone`            | Halftone            | skip     | -                     | Content gallery effect; the apps show lists and cards, not galleries |

## Media playback (`media`, 7)

| Slug               | Pattern          | Decision | Kit component or card | Reason                        |
| ------------------ | ---------------- | -------- | --------------------- | ----------------------------- |
| `video-controls`   | Video Controls   | skip     | -                     | No media playback in the apps |
| `seek-preview`     | Seek Preview     | skip     | -                     | No media playback in the apps |
| `mini-player`      | Mini Player      | skip     | -                     | No media playback in the apps |
| `playback-speed`   | Playback Speed   | skip     | -                     | No media playback in the apps |
| `caption-settings` | Caption Settings | skip     | -                     | No media playback in the apps |
| `autoplay-next`    | Autoplay Next    | skip     | -                     | No media playback in the apps |
| `audio-player`     | Audio Player     | skip     | -                     | No media playback in the apps |

## Layout (`layout`, 17)

| Slug                   | Pattern              | Decision | Kit component or card     | Reason                                                                            |
| ---------------------- | -------------------- | -------- | ------------------------- | --------------------------------------------------------------------------------- |
| `fixed-header`         | Fixed Header         | have     | layout/app-shell header   | In the kit                                                                        |
| `sticky-header`        | Sticky Header        | have     | layout/app-shell header   | In the kit                                                                        |
| `hybrid-header`        | Hybrid Header        | skip     | -                         | One header behaviour is enough                                                    |
| `sticky-action-bar`    | Sticky Action Bar    | build    | #132                      | Save and cancel stay visible in long forms                                        |
| `split-view`           | Split View           | skip     | -                         | Apps are single-column on phones                                                  |
| `sidebar-layout`       | Sidebar Layout       | have     | layout/app-shell sidebar  | In the kit                                                                        |
| `responsive-grid`      | Responsive Grid      | have     | docs/layout.md grid rules | In the kit                                                                        |
| `bento-grid`           | Bento Grid           | build    | #133                      | Dashboard layout                                                                  |
| `safe-area`            | Safe Area            | build    | #131                      | app-shell uses env() insets inline; make it a shared helper with the bar and rail |
| `hero-section`         | Hero Section         | skip     | -                         | Marketing or editorial layout; not an app screen                                  |
| `card-grid`            | Card Grid            | have     | docs/layout.md grid rules | In the kit                                                                        |
| `dashboard-layout`     | Dashboard Layout     | build    | #133                      | Home and overview screens                                                         |
| `magazine-layout`      | Magazine Layout      | skip     | -                         | Marketing or editorial layout; not an app screen                                  |
| `z-pattern`            | Z-pattern            | skip     | -                         | Marketing or editorial layout; not an app screen                                  |
| `f-pattern`            | F-pattern            | skip     | -                         | Marketing or editorial layout; not an app screen                                  |
| `full-bleed`           | Full Bleed           | skip     | -                         | Marketing or editorial layout; not an app screen                                  |
| `resizable-split-pane` | Resizable Split Pane | skip     | -                         | Desktop-only power feature, no screen needs it                                    |

## Data visualization (`data-viz`, 28)

| Slug                | Pattern           | Decision | Kit component or card                          | Reason                              |
| ------------------- | ----------------- | -------- | ---------------------------------------------- | ----------------------------------- |
| `chart-brushing`    | Chart Brushing    | have     | chart/brush-chart                              | Range filter linked to a list       |
| `gantt-chart`       | Gantt Chart       | skip     | -                                              | Specialised chart no app needs now  |
| `candlestick-chart` | Candlestick Chart | have     | chart/money-chart                              | mock-trading                        |
| `choropleth-map`    | Choropleth Map    | skip     | -                                              | Specialised chart no app needs now  |
| `bar-chart`         | Bar Chart         | build    | #155                                           | Extend chart                        |
| `line-chart`        | Line Chart        | have     | chart (LineChart); tooltips and tables in #155 | In the kit                          |
| `donut-chart`       | Donut Chart       | have     | chart/share-chart                              | Shares                              |
| `sparkline`         | Sparkline         | build    | #154                                           | Inline trend for KPI cards          |
| `gauge`             | Gauge             | have     | chart/goal-chart                               | Half circle gauge                   |
| `heatmap`           | Heatmap           | have     | chart/heatmap                                  | In the kit                          |
| `kpi-card`          | KPI Card          | build    | #154                                           | stat-card has no trend or sparkline |
| `stacked-bar-chart` | Stacked Bar Chart | build    | #155                                           | Extend chart                        |
| `column-chart`      | Column Chart      | build    | #155                                           | Same family as bar chart            |
| `pie-chart`         | Pie Chart         | build    | #158                                           | Shares; the donut is preferred      |
| `venn-diagram`      | Venn Diagram      | skip     | -                                              | Specialised chart no app needs now  |
| `bubble-chart`      | Bubble Chart      | skip     | -                                              | Specialised chart no app needs now  |
| `radar-chart`       | Radar Chart       | skip     | -                                              | Specialised chart no app needs now  |
| `scatter-plot`      | Scatter Plot      | skip     | -                                              | Specialised chart no app needs now  |
| `area-chart`        | Area Chart        | build    | #155                                           | Extend chart                        |
| `histogram`         | Histogram         | skip     | -                                              | Specialised chart no app needs now  |
| `treemap`           | Treemap           | skip     | -                                              | Specialised chart no app needs now  |
| `waterfall-chart`   | Waterfall Chart   | have     | chart/money-chart                              | Money apps                          |
| `box-plot`          | Box Plot          | skip     | -                                              | Specialised chart no app needs now  |
| `bullet-chart`      | Bullet Chart      | have     | chart/goal-chart                               | Bar, target, bands                  |
| `waffle-chart`      | Waffle Chart      | have     | chart/share-chart                              | Shares                              |
| `calendar-heatmap`  | Calendar Heatmap  | have     | month-calendar/heatmap (selectable, #156)      | Daily activity                      |
| `slope-chart`       | Slope Chart       | skip     | -                                              | Specialised chart no app needs now  |
| `polar-area-chart`  | Polar Area Chart  | skip     | -                                              | Specialised chart no app needs now  |

## Motion (`motion`, 15)

| Slug                        | Pattern                   | Decision | Kit component or card  | Reason                                   |
| --------------------------- | ------------------------- | -------- | ---------------------- | ---------------------------------------- |
| `reduced-motion`            | Reduced Motion            | have     | lib/use-reduced-motion | useReducedMotion hook and the token rule |
| `page-transition`           | Page Transition           | have     | motion/reveal          | PageTransition, enter only               |
| `expand-collapse-motion`    | Expand/Collapse Motion    | have     | motion/collapse        | Collapse, 0fr to 1fr                     |
| `micro-interaction`         | Micro-interaction         | skip     | -                      | Decorative motion without a task         |
| `shake-on-error`            | Shake on Error            | skip     | -                      | Decorative; the error text is the signal |
| `shared-element-transition` | Shared Element Transition | skip     | -                      | Decorative motion without a task         |
| `scroll-reveal`             | Scroll Reveal             | skip     | -                      | Decorative motion without a task         |
| `parallax`                  | Parallax                  | skip     | -                      | Decorative motion without a task         |
| `ease-in-out`               | Ease In / Ease Out        | have     | motion tokens          | --ease-in, --ease-out, --ease-in-out     |
| `fade`                      | Fade                      | have     | motion/reveal          | Reveal variant fade                      |
| `slide`                     | Slide                     | have     | motion/reveal          | Reveal slide variants                    |
| `spring`                    | Spring                    | have     | motion/reveal          | Reveal variant pop, --ease-spring        |
| `bounce`                    | Bounce                    | skip     | -                      | Decorative motion without a task         |
| `stagger`                   | Stagger                   | have     | motion/reveal          | Stagger, --stagger-step                  |
| `zoom-transition`           | Zoom Transition           | skip     | -                      | Decorative motion without a task         |

## Text motion (`text-motion`, 12)

| Slug                    | Pattern               | Decision | Kit component or card | Reason                 |
| ----------------------- | --------------------- | -------- | --------------------- | ---------------------- |
| `count-up`              | Count Up              | skip     | -                     | Decorative text effect |
| `typewriter`            | Typewriter            | skip     | -                     | Decorative text effect |
| `rotating-words`        | Rotating Words        | skip     | -                     | Decorative text effect |
| `marquee`               | Marquee               | skip     | -                     | Decorative text effect |
| `text-scramble`         | Text Scramble         | skip     | -                     | Decorative text effect |
| `staggered-text-reveal` | Staggered Text Reveal | skip     | -                     | Decorative text effect |
| `fade-up`               | Fade Up               | skip     | -                     | Decorative text effect |
| `animated-highlight`    | Animated Highlight    | skip     | -                     | Decorative text effect |
| `mask-reveal`           | Mask Reveal           | skip     | -                     | Decorative text effect |
| `blur-in`               | Blur In               | skip     | -                     | Decorative text effect |
| `split-flap`            | Split Flap            | skip     | -                     | Decorative text effect |
| `shiny-text`            | Shiny Text            | skip     | -                     | Decorative text effect |

## Gesture (`gesture`, 13)

| Slug                 | Pattern            | Decision | Kit component or card         | Reason                                 |
| -------------------- | ------------------ | -------- | ----------------------------- | -------------------------------------- |
| `pull-to-refresh`    | Pull to Refresh    | have     | touch-actions/pull-to-refresh | In the kit                             |
| `swipe-to-delete`    | Swipe to Delete    | have     | touch-actions/swipe-to-delete | In the kit                             |
| `drag-and-drop`      | Drag and Drop      | have     | sortable/sortable             | Grip, pointer and keyboard             |
| `long-press`         | Long Press         | have     | touch-actions/use-long-press  | In the kit                             |
| `swipe-to-dismiss`   | Swipe to Dismiss   | build    | #134                          | Part of the bottom sheet               |
| `pinch-to-zoom`      | Pinch to Zoom      | skip     | -                             | No screen needs this touch gesture now |
| `swipe-navigation`   | Swipe Navigation   | skip     | -                             | No screen needs this touch gesture now |
| `double-tap`         | Double Tap         | skip     | -                             | No screen needs this touch gesture now |
| `tap`                | Tap                | skip     | -                             | No screen needs this touch gesture now |
| `edge-swipe`         | Edge Swipe         | skip     | -                             | No screen needs this touch gesture now |
| `momentum-scrolling` | Momentum Scrolling | skip     | -                             | No screen needs this touch gesture now |
| `scroll-bounce`      | Scroll Bounce      | skip     | -                             | No screen needs this touch gesture now |
| `slide-to-unlock`    | Slide to Unlock    | skip     | -                             | No screen needs this touch gesture now |

## Cursor effects (`cursor`, 9)

| Slug              | Pattern           | Decision | Kit component or card | Reason                    |
| ----------------- | ----------------- | -------- | --------------------- | ------------------------- |
| `magnetic-button` | Magnetic Button   | skip     | -                     | Decorative pointer effect |
| `image-trail`     | Image Trail       | skip     | -                     | Decorative pointer effect |
| `hover-reveal`    | Hover Reveal      | skip     | -                     | Decorative pointer effect |
| `blend-cursor`    | Blend Mode Cursor | skip     | -                     | Decorative pointer effect |
| `spotlight`       | Spotlight         | skip     | -                     | Decorative pointer effect |
| `tilt-card`       | Tilt Card         | skip     | -                     | Decorative pointer effect |
| `cursor-label`    | Cursor Label      | skip     | -                     | Decorative pointer effect |
| `ripple`          | Ripple            | skip     | -                     | Decorative pointer effect |
| `cursor-trail`    | Cursor Trail      | skip     | -                     | Decorative pointer effect |

## Navigation (`navigation`, 23)

| Slug                     | Pattern                  | Decision | Kit component or card                              | Reason                                               |
| ------------------------ | ------------------------ | -------- | -------------------------------------------------- | ---------------------------------------------------- |
| `scroll-shadows`         | Scroll Shadows           | build    | #132                                               | Long lists and forms                                 |
| `minimap`                | Minimap                  | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `interactive-transcript` | Interactive Transcript   | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `breadcrumb`             | Breadcrumb               | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `pagination`             | Pagination               | have     | table/data-table                                   | Part of the data table                               |
| `navbar`                 | Navbar                   | have     | layout/app-shell top bar                           | In the kit                                           |
| `sidebar-navigation`     | Sidebar Navigation       | have     | layout/app-shell sidebar; rail and tab bar in #131 | In the kit                                           |
| `bottom-tab-bar`         | Bottom Tab Bar           | build    | #131                                               | Phones                                               |
| `stepper`                | Stepper / Step Indicator | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `mobile-menu`            | Mobile Menu              | have     | layout/app-shell menu sheet                        | In the kit                                           |
| `infinite-scroll`        | Infinite Scroll          | have     | long-list/infinite-scroll                          | In the kit                                           |
| `load-more`              | Load More                | have     | long-list/load-more                                | In the kit                                           |
| `mega-menu`              | Mega Menu                | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `table-of-contents`      | Table of Contents        | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `back-to-top`            | Back to Top              | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `back-navigation`        | Back Navigation          | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `history-back`           | History Back             | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `hierarchy-back`         | Hierarchy Back           | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `horizontal-scroll`      | Horizontal Scroll        | skip     | -                                                  | No app screen needs it now (apps are small and flat) |
| `navigation-rail`        | Navigation Rail          | build    | #131                                               | Tablets                                              |
| `skip-link`              | Skip Link                | have     | layout/app-shell skip link                         | In the kit                                           |
| `footer`                 | Footer                   | have     | layout/app-shell footer                            | In the kit                                           |
| `menubar`                | Menubar                  | skip     | -                                                  | No app screen needs it now (apps are small and flat) |

## Disclosure (`disclosure`, 8)

| Slug                | Pattern           | Decision | Kit component or card          | Reason                 |
| ------------------- | ----------------- | -------- | ------------------------------ | ---------------------- |
| `overflow-tabs`     | Overflow Tabs     | have     | nav-tabs scrolls sideways      | In the kit             |
| `accordion`         | Accordion         | have     | disclosure                     | In the kit             |
| `tabs`              | Tabs              | have     | nav-tabs, ui/segmented-control | In the kit             |
| `read-more`         | Read More         | skip     | -                              | No screen needs it now |
| `disclosure`        | Disclosure        | have     | disclosure                     | In the kit             |
| `tree-view`         | Tree View         | skip     | -                              | No screen needs it now |
| `collapsible-panel` | Collapsible Panel | have     | disclosure                     | In the kit             |
| `scrollable-tabs`   | Scrollable Tabs   | have     | nav-tabs scrolls sideways      | In the kit             |

## Feedback (`feedback`, 11)

| Slug                   | Pattern              | Decision | Kit component or card  | Reason                                                   |
| ---------------------- | -------------------- | -------- | ---------------------- | -------------------------------------------------------- |
| `alert-banner`         | Alert Banner         | have     | ui/alert-banner        | In the kit                                               |
| `inline-validation`    | Inline Validation    | build    | #138                   | Forms                                                    |
| `toast`                | Toast                | build    | #137                   | ui/sonner has the toaster; add undo and progress         |
| `snackbar`             | Snackbar             | build    | #137                   | Same as toast                                            |
| `error-summary`        | Error Summary        | build    | #138                   | Forms                                                    |
| `undo`                 | Undo                 | have     | toasts (toastWithUndo) | Undo in the toast                                        |
| `callout`              | Callout              | have     | ui/notice              | In the kit                                               |
| `notification-center`  | Notification Center  | skip     | -                      | One-user apps have no inbox                              |
| `progress-toast`       | Progress Toast       | build    | #137                   | Long jobs                                                |
| `confirmation-message` | Confirmation Message | build    | #137                   | Toast                                                    |
| `push-notification`    | Push Notification    | skip     | -                      | Web Push is the shared module in project-standards #1315 |

## Loading (`loading`, 9)

| Slug              | Pattern         | Decision | Kit component or card | Reason                          |
| ----------------- | --------------- | -------- | --------------------- | ------------------------------- |
| `skeleton`        | Skeleton        | have     | ui/skeleton           | In the kit                      |
| `spinner`         | Spinner         | have     | ui/spinner            | In the kit                      |
| `progress-bar`    | Progress Bar    | have     | progress-bar          | In the kit                      |
| `progress-ring`   | Progress Ring   | skip     | -                     | progress-bar is enough          |
| `optimistic-ui`   | Optimistic UI   | build    | #139                  | Helpers                         |
| `delayed-spinner` | Delayed Spinner | build    | #139                  | load-state                      |
| `loading-overlay` | Loading Overlay | skip     | -                     | load-state regions cover it     |
| `blur-up-image`   | Blur-up Image   | skip     | -                     | Apps show few images            |
| `top-loading-bar` | Top Loading Bar | skip     | -                     | Spinner and skeleton are enough |

## Indicators (`indicator`, 16)

| Slug                      | Pattern                 | Decision | Kit component or card | Reason                         |
| ------------------------- | ----------------------- | -------- | --------------------- | ------------------------------ |
| `badge`                   | Badge                   | have     | ui/badge              | In the kit                     |
| `status-dot`              | Status Dot              | have     | ui/badge              | In the kit                     |
| `tag`                     | Tag                     | have     | ui/badge              | In the kit                     |
| `avatar`                  | Avatar                  | skip     | -                     | Decorative or covered by badge |
| `avatar-group`            | Avatar Group            | skip     | -                     | Decorative or covered by badge |
| `page-indicator`          | Page Indicator          | skip     | -                     | Decorative or covered by badge |
| `unread-indicator`        | Unread Indicator        | skip     | -                     | Decorative or covered by badge |
| `presence`                | Presence                | skip     | -                     | Decorative or covered by badge |
| `notification-dot`        | Notification Dot        | skip     | -                     | Decorative or covered by badge |
| `feature-dot`             | Feature Dot             | skip     | -                     | Decorative or covered by badge |
| `scroll-progress`         | Scroll Progress         | skip     | -                     | Decorative or covered by badge |
| `password-strength-meter` | Password Strength Meter | skip     | -                     | Decorative or covered by badge |
| `divider`                 | Divider                 | skip     | -                     | Decorative or covered by badge |
| `kbd`                     | Kbd                     | skip     | -                     | Decorative or covered by badge |
| `relative-time`           | Relative Time           | skip     | -                     | Decorative or covered by badge |
| `meter`                   | Meter                   | have     | progress-bar          | In the kit                     |

## Lists and tables (`list-table`, 18)

| Slug                | Pattern            | Decision | Kit component or card         | Reason                                     |
| ------------------- | ------------------ | -------- | ----------------------------- | ------------------------------------------ |
| `column-mapping`    | Column Mapping     | skip     | -                             | Specialised table or list no app needs now |
| `marquee-selection` | Marquee Selection  | skip     | -                             | Specialised table or list no app needs now |
| `fill-handle`       | Fill Handle        | skip     | -                             | Specialised table or list no app needs now |
| `waypoint-reorder`  | Waypoint Reorder   | skip     | -                             | Specialised table or list no app needs now |
| `list`              | List               | have     | list                          | In the kit                                 |
| `data-table`        | Data Table         | have     | table/data-table              | Sort, filter, columns, paging              |
| `selectable-table`  | Selectable Table   | have     | table/data-table (selectable) | Row selection                              |
| `description-list`  | Description List   | have     | description-list              | In the kit                                 |
| `timeline`          | Timeline           | have     | list/timeline                 | History views                              |
| `kanban-board`      | Kanban Board       | have     | sortable/sortable             | KanbanBoard, cross-column moves            |
| `sortable-list`     | Sortable List      | have     | sortable/sortable             | SortableList, reorder                      |
| `grouped-list`      | Grouped List       | have     | list/grouped-list             | Lists by day                               |
| `virtualized-list`  | Virtualized List   | have     | long-list/virtualized-list    | In the kit                                 |
| `diff-viewer`       | Diff Viewer        | have     | revision-history              | In the kit                                 |
| `expandable-row`    | Expandable Row     | skip     | -                             | Specialised table or list no app needs now |
| `grid-list-toggle`  | Grid / List Toggle | skip     | -                             | Specialised table or list no app needs now |
| `comparison-table`  | Comparison Table   | skip     | -                             | Specialised table or list no app needs now |
| `activity-feed`     | Activity Feed      | have     | list/timeline                 | Same card as timeline                      |

## Special input (`special-input`, 19)

| Slug                  | Pattern             | Decision | Kit component or card               | Reason                                              |
| --------------------- | ------------------- | -------- | ----------------------------------- | --------------------------------------------------- |
| `seat-map`            | Seat Map            | skip     | -                                   | Booking, design or niche input the apps do not have |
| `upload-queue`        | Upload Queue        | have     | file-upload/upload-queue            | Part of file upload                                 |
| `fare-calendar`       | Fare Calendar       | skip     | -                                   | Booking, design or niche input the apps do not have |
| `stay-availability`   | Stay Availability   | skip     | -                                   | Booking, design or niche input the apps do not have |
| `time-zone-converter` | Time Zone Converter | skip     | -                                   | Booking, design or niche input the apps do not have |
| `date-picker`         | Date Picker         | have     | ui/date-field                       | Calendar popup                                      |
| `file-upload`         | File Upload         | have     | file-upload/file-upload             | Drop, paste and a queue                             |
| `date-range-picker`   | Date Range Picker   | have     | ui/date-range-field                 | Periods                                             |
| `time-picker`         | Time Picker         | have     | ui/date-field (TimeField)           | Times                                               |
| `calendar`            | Calendar            | have     | month-calendar                      | In the kit                                          |
| `image-cropper`       | Image Cropper       | skip     | -                                   | Booking, design or niche input the apps do not have |
| `color-picker`        | Color Picker        | skip     | -                                   | Booking, design or niche input the apps do not have |
| `signature-pad`       | Signature Pad       | skip     | -                                   | Booking, design or niche input the apps do not have |
| `date-input`          | Date Input          | have     | ui/date-field, ui/date-stepper      | In the kit                                          |
| `quick-date-chips`    | Quick Date Chips    | have     | ui/quick-date-chips                 | Today, Yesterday                                    |
| `time-slots`          | Time Slots          | skip     | -                                   | Booking, design or niche input the apps do not have |
| `month-picker`        | Month Picker        | have     | ui/month-field                      | Year header and 12 months                           |
| `wheel-picker`        | Wheel Picker        | skip     | -                                   | Booking, design or niche input the apps do not have |
| `recurrence-picker`   | Recurrence Picker   | have     | recurrence-picker/recurrence-picker | Repeating schedules                                 |

## Selection (`selection`, 14)

| Slug                | Pattern           | Decision | Kit component or card       | Reason                                 |
| ------------------- | ----------------- | -------- | --------------------------- | -------------------------------------- |
| `segmented-control` | Segmented Control | have     | ui/segmented-control        | In the kit                             |
| `switch`            | Switch            | have     | ui/switch                   | In the kit                             |
| `checkbox`          | Checkbox          | have     | ui/checkbox                 | In the kit                             |
| `radio-group`       | Radio Group       | have     | ui/radio-group              | One of a few visible options           |
| `select`            | Select            | have     | ui/select, ui/native-select | In the kit                             |
| `combobox`          | Combobox          | have     | ui/combobox                 | In the kit                             |
| `filter-chip`       | Filter Chip       | have     | search-filter/filter-chip   | In the kit                             |
| `multi-select`      | Multi-select      | build    | #144                        | Combobox with several values           |
| `slider`            | Slider            | have     | ui/slider                   | A value on a scale                     |
| `range-slider`      | Range Slider      | have     | ui/slider                   | Two values                             |
| `listbox`           | Listbox           | skip     | -                           | Specialised selection no app needs now |
| `radio-card`        | Radio Card        | have     | ui/radio-group (RadioCard)  | An option as a card                    |
| `cascader`          | Cascader          | skip     | -                           | Specialised selection no app needs now |
| `transfer-list`     | Transfer List     | skip     | -                           | Specialised selection no app needs now |

## Text input (`text-input`, 25)

| Slug                 | Pattern                     | Decision | Kit component or card          | Reason                                               |
| -------------------- | --------------------------- | -------- | ------------------------------ | ---------------------------------------------------- |
| `repeatable-fields`  | Repeatable Fields           | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `slash-command-menu` | Slash Command Menu          | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `text-field`         | Text Field                  | have     | ui/input, ui/field             | In the kit                                           |
| `password-field`     | Password Field              | have     | ui/input                       | In the kit                                           |
| `search-field`       | Search Field                | have     | ui/input, search/search-dialog | In the kit                                           |
| `otp-input`          | OTP Input                   | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `textarea`           | Textarea                    | have     | ui/textarea                    | In the kit                                           |
| `number-stepper`     | Number Stepper              | have     | ui/number-input                | Minus and plus buttons                               |
| `input-mask`         | Input Mask                  | have     | ui/masked-input                | Money and unit                                       |
| `tag-input`          | Tag Input                   | build    | #144                           | Tags                                                 |
| `multi-step-form`    | Multi-step Form             | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `floating-label`     | Floating Label              | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `inline-edit`        | Inline Edit                 | have     | inline-edit                    | Edit in place                                        |
| `formatting-toolbar` | Floating Formatting Toolbar | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `helper-text`        | Helper Text                 | build    | #138                           | Field description                                    |
| `required-mark`      | Required and Optional Marks | build    | #138                           | Field                                                |
| `placeholder`        | Placeholder                 | have     | ui/input                       | In the kit                                           |
| `label`              | Label                       | have     | ui/label                       | In the kit                                           |
| `character-counter`  | Character Counter           | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `max-length`         | Max Length                  | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `clear-button`       | Clear Button                | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `numeric-keypad`     | Numeric Keypad              | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `input-group`        | Input Group                 | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `phone-input`        | Phone Input                 | skip     | -                              | Specialised input; auth inputs belong to shared-auth |
| `emoji-picker`       | Emoji Picker                | skip     | -                              | Specialised input; auth inputs belong to shared-auth |

## Buttons (`button`, 15)

| Slug              | Pattern         | Decision | Kit component or card | Reason                    |
| ----------------- | --------------- | -------- | --------------------- | ------------------------- |
| `button`          | Button          | have     | ui/button             | In the kit                |
| `icon-button`     | Icon Button     | have     | ui/button size icon   | In the kit                |
| `loading-button`  | Loading Button  | have     | busy-button           | In the kit                |
| `disabled-button` | Disabled Button | have     | ui/button             | In the kit                |
| `toggle-button`   | Toggle Button   | have     | toggle-chips          | In the kit                |
| `fab`             | FAB             | skip     | -                     | Variant covered by button |
| `copy-button`     | Copy Button     | skip     | -                     | Variant covered by button |
| `split-button`    | Split Button    | skip     | -                     | Variant covered by button |
| `hold-to-confirm` | Hold to Confirm | skip     | -                     | Variant covered by button |
| `close-button`    | Close Button    | have     | ui/dialog, ui/sheet   | In the kit                |
| `refresh-button`  | Refresh Button  | skip     | -                     | Variant covered by button |
| `zoom-controls`   | Zoom Controls   | skip     | -                     | Variant covered by button |
| `download-button` | Download Button | skip     | -                     | Variant covered by button |
| `button-group`    | Button Group    | have     | ui/segmented-control  | In the kit                |
| `speed-dial`      | Speed Dial      | skip     | -                     | Variant covered by button |

## AI (`ai`, 17)

| Slug                  | Pattern             | Decision | Kit component or card         | Reason                    |
| --------------------- | ------------------- | -------- | ----------------------------- | ------------------------- |
| `chat-interface`      | Chat Interface      | have     | ai-chat/chat-interface        | In the kit                |
| `streaming-text`      | Streaming Text      | have     | ai-chat/streaming-text        | In the kit                |
| `prompt-input`        | Prompt Input        | have     | ai-chat/prompt-input          | In the kit                |
| `suggested-prompts`   | Suggested Prompts   | have     | ai-assist/suggested-prompts   | In the kit                |
| `thinking-indicator`  | Thinking Indicator  | have     | ai-chat/thinking-indicator    | In the kit                |
| `response-feedback`   | Response Feedback   | have     | ai-assist/response-feedback   | In the kit                |
| `citation`            | Citation            | skip     | -                             | Beyond the AI shell cards |
| `model-picker`        | Model Picker        | skip     | -                             | Beyond the AI shell cards |
| `regenerate-response` | Regenerate Response | have     | ai-assist/regenerate-response | In the kit                |
| `edit-prompt`         | Edit Prompt         | skip     | -                             | Beyond the AI shell cards |
| `file-attachment`     | File Attachment     | skip     | -                             | Beyond the AI shell cards |
| `agent-steps`         | Agent Steps         | have     | ai-agent/agent-steps          | In the kit                |
| `tool-approval`       | Tool Approval       | have     | ai-agent/tool-approval        | In the kit                |
| `canvas-split-view`   | Canvas Split View   | skip     | -                             | Beyond the AI shell cards |
| `inline-ai`           | Inline AI           | skip     | -                             | Beyond the AI shell cards |
| `voice-mode`          | Voice Mode          | skip     | -                             | Beyond the AI shell cards |
| `context-pills`       | Context Pills       | have     | ai-assist/context-pills       | In the kit                |

## Completion and reward (`completion`, 9)

| Slug                           | Pattern                      | Decision | Kit component or card         | Reason                              |
| ------------------------------ | ---------------------------- | -------- | ----------------------------- | ----------------------------------- |
| `success-screen`               | Success Screen               | have     | success/success-screen        | Checkmark, title, next step         |
| `success-checkmark`            | Success Checkmark            | have     | success/success-checkmark     | Drawn check, polite status          |
| `confetti`                     | Confetti                     | have     | success/confetti              | One burst, off under reduced motion |
| `receipt-summary`              | Receipt Summary              | skip     | -                             | Decorative; a toast confirms        |
| `streak`                       | Streak                       | have     | achievement/streak            | Count, best run, week marks         |
| `achievement-badge`            | Achievement Badge            | have     | achievement/achievement-badge | Earned or locked, in words          |
| `completed-task-strikethrough` | Completed Task Strikethrough | have     | achievement/completed-text    | Crossed out, hidden Done            |
| `completion-stamp`             | Completion Stamp             | have     | achievement/completion-stamp  | Still Done stamp                    |
| `send-animation`               | Send Animation               | skip     | -                             | Decorative; a toast confirms        |

## Events and rewards (`rewards`, 6)

| Slug               | Pattern          | Decision | Kit component or card                 | Reason                                                      |
| ------------------ | ---------------- | -------- | ------------------------------------- | ----------------------------------------------------------- |
| `attendance-check` | Attendance Check | skip     | -                                     | Gamified rewards and campaigns; the apps are personal tools |
| `prize-wheel`      | Prize Wheel      | skip     | -                                     | Gamified rewards and campaigns; the apps are personal tools |
| `scratch-card`     | Scratch Card     | skip     | -                                     | Gamified rewards and campaigns; the apps are personal tools |
| `leaderboard`      | Leaderboard      | skip     | -                                     | Gamified rewards and campaigns; the apps are personal tools |
| `level-progress`   | Level Progress   | have     | goal-level (level-card, level-ladder) | In the kit                                                  |
| `referral-reward`  | Referral Reward  | skip     | -                                     | Gamified rewards and campaigns; the apps are personal tools |

## Pricing and discounts (`pricing-display`, 10)

| Slug                      | Pattern                 | Decision | Kit component or card | Reason                |
| ------------------------- | ----------------------- | -------- | --------------------- | --------------------- |
| `pricing-plan-comparison` | Pricing Plan Comparison | skip     | -                     | The apps sell nothing |
| `strikethrough-price`     | Strikethrough Price     | skip     | -                     | The apps sell nothing |
| `discount-badge`          | Discount Badge          | skip     | -                     | The apps sell nothing |
| `countdown`               | Countdown               | skip     | -                     | The apps sell nothing |
| `coupon-claim`            | Coupon Claim            | skip     | -                     | The apps sell nothing |
| `bundle-deal`             | Bundle Deal             | skip     | -                     | The apps sell nothing |
| `low-stock-indicator`     | Low Stock Indicator     | skip     | -                     | The apps sell nothing |
| `lowest-price-label`      | Lowest Price Label      | skip     | -                     | The apps sell nothing |
| `reward-points`           | Reward Points           | skip     | -                     | The apps sell nothing |
| `free-shipping-progress`  | Free Shipping Progress  | skip     | -                     | The apps sell nothing |

## Order and payment (`checkout`, 11)

| Slug                       | Pattern                  | Decision | Kit component or card | Reason                |
| -------------------------- | ------------------------ | -------- | --------------------- | --------------------- |
| `product-variant-selector` | Product Variant Selector | skip     | -                     | The apps sell nothing |
| `split-bill`               | Split Bill               | skip     | -                     | The apps sell nothing |
| `pickup-store-finder`      | Pickup Store Finder      | skip     | -                     | The apps sell nothing |
| `subscribe-and-save`       | Subscribe and Save       | skip     | -                     | The apps sell nothing |
| `return-exchange`          | Return and Exchange      | skip     | -                     | The apps sell nothing |
| `cart`                     | Cart                     | skip     | -                     | The apps sell nothing |
| `checkout-summary`         | Checkout Summary         | skip     | -                     | The apps sell nothing |
| `address-form`             | Address Form             | skip     | -                     | The apps sell nothing |
| `payment-method`           | Payment Method           | skip     | -                     | The apps sell nothing |
| `order-tracking`           | Order Tracking           | skip     | -                     | The apps sell nothing |
| `order-cancellation`       | Order Cancellation       | skip     | -                     | The apps sell nothing |

## Money and verification (`finance`, 6)

| Slug                  | Pattern             | Decision | Kit component or card | Reason                                                            |
| --------------------- | ------------------- | -------- | --------------------- | ----------------------------------------------------------------- |
| `pin-pad`             | PIN Pad             | skip     | -                     | The apps move no money; pin and transfer screens are out of scope |
| `secure-keypad`       | Secure Keypad       | skip     | -                     | The apps move no money; pin and transfer screens are out of scope |
| `phone-verification`  | Phone Verification  | skip     | -                     | The apps move no money; pin and transfer screens are out of scope |
| `transfer-amount`     | Transfer Amount     | skip     | -                     | The apps move no money; pin and transfer screens are out of scope |
| `recipient-account`   | Recipient Account   | skip     | -                     | The apps move no money; pin and transfer screens are out of scope |
| `transaction-history` | Transaction History | skip     | -                     | The apps move no money; pin and transfer screens are out of scope |

## Booking (`booking`, 6)

| Slug                   | Pattern              | Decision | Kit component or card | Reason                    |
| ---------------------- | -------------------- | -------- | --------------------- | ------------------------- |
| `service-booking`      | Service Booking      | skip     | -                     | The apps take no bookings |
| `reschedule`           | Reschedule           | skip     | -                     | The apps take no bookings |
| `waitlist`             | Waitlist             | skip     | -                     | The apps take no bookings |
| `guest-selector`       | Guest Selector       | skip     | -                     | The apps take no bookings |
| `stay-search-bar`      | Stay Search Bar      | skip     | -                     | The apps take no bookings |
| `booking-confirmation` | Booking Confirmation | skip     | -                     | The apps take no bookings |

## Reaction and share (`reaction-share`, 23)

| Slug                | Pattern             | Decision | Kit component or card | Reason                               |
| ------------------- | ------------------- | -------- | --------------------- | ------------------------------------ |
| `star-rating`       | Star Rating         | skip     | -                     | Single-user apps; no social features |
| `like-button`       | Like Button         | skip     | -                     | Single-user apps; no social features |
| `share-sheet`       | Share Sheet         | skip     | -                     | Single-user apps; no social features |
| `emoji-reaction`    | Emoji Reaction      | skip     | -                     | Single-user apps; no social features |
| `thumbs-feedback`   | Thumbs Feedback     | skip     | -                     | Single-user apps; no social features |
| `rating-summary`    | Rating Summary      | skip     | -                     | Single-user apps; no social features |
| `copy-link`         | Copy Link           | skip     | -                     | Single-user apps; no social features |
| `nps-scale`         | NPS Scale           | skip     | -                     | Single-user apps; no social features |
| `invite-dialog`     | Invite Dialog       | skip     | -                     | Single-user apps; no social features |
| `mention`           | Mention             | skip     | -                     | Single-user apps; no social features |
| `comment-thread`    | Comment Thread      | skip     | -                     | Single-user apps; no social features |
| `emoji-rating`      | Emoji Rating        | skip     | -                     | Single-user apps; no social features |
| `written-review`    | Written Review      | skip     | -                     | Single-user apps; no social features |
| `rating-slider`     | Rating Slider       | skip     | -                     | Single-user apps; no social features |
| `rating-tags`       | Rating Tags         | skip     | -                     | Single-user apps; no social features |
| `rating-badge`      | Rating Badge        | skip     | -                     | Single-user apps; no social features |
| `wishlist-bookmark` | Wishlist / Bookmark | skip     | -                     | Single-user apps; no social features |
| `qr-sharing`        | QR Sharing          | skip     | -                     | Single-user apps; no social features |
| `send-forward`      | Send / Forward      | skip     | -                     | Single-user apps; no social features |
| `repost`            | Repost              | skip     | -                     | Single-user apps; no social features |
| `nearby-share`      | Nearby Share        | skip     | -                     | Single-user apps; no social features |
| `follow`            | Follow              | skip     | -                     | Single-user apps; no social features |
| `export`            | Export              | skip     | -                     | Single-user apps; no social features |

## Messaging (`messaging`, 6)

| Slug               | Pattern          | Decision | Kit component or card | Reason                               |
| ------------------ | ---------------- | -------- | --------------------- | ------------------------------------ |
| `message-grouping` | Message Grouping | skip     | -                     | The apps have no chat between people |
| `unread-count`     | Unread Count     | skip     | -                     | The apps have no chat between people |
| `typing-indicator` | Typing Indicator | skip     | -                     | The apps have no chat between people |
| `message-reply`    | Message Reply    | skip     | -                     | The apps have no chat between people |
| `message-retry`    | Message Retry    | skip     | -                     | The apps have no chat between people |
| `pinned-message`   | Pinned Message   | skip     | -                     | The apps have no chat between people |

## Search and discovery (`search-discovery`, 10)

| Slug                    | Pattern               | Decision | Kit component or card               | Reason                    |
| ----------------------- | --------------------- | -------- | ----------------------------------- | ------------------------- |
| `rule-builder`          | Rule Builder          | skip     | -                                   | No screen needs it now    |
| `search-this-area`      | Search This Area      | skip     | -                                   | No screen needs it now    |
| `search-suggestions`    | Search Suggestions    | have     | search-assist/search-suggestions    | In the kit                |
| `recent-searches`       | Recent Searches       | have     | search-assist/recent-searches       | In the kit                |
| `trending-searches`     | Trending Searches     | skip     | -                                   | No screen needs it now    |
| `search-filters`        | Search Filters        | have     | search-filter/search-filters        | In the kit                |
| `search-sort`           | Search Sort           | have     | search-filter/search-sort           | In the kit                |
| `search-term-highlight` | Search Term Highlight | have     | search-assist/search-term-highlight | In the kit                |
| `search-scope-tabs`     | Search Scope Tabs     | have     | search-filter/search-scope-tabs     | Count per scope, a status |
| `recently-viewed`       | Recently Viewed       | skip     | -                                   | No screen needs it now    |

## Onboarding (`onboarding`, 14)

| Slug                       | Pattern                  | Decision | Kit component or card | Reason                                                    |
| -------------------------- | ------------------------ | -------- | --------------------- | --------------------------------------------------------- |
| `onboarding-carousel`      | Onboarding Carousel      | skip     | -                     | Single-user apps; first run is covered by the cards above |
| `coach-mark`               | Coach Mark               | build    | #169                  | First run                                                 |
| `product-tour`             | Product Tour             | build    | #169                  | First run                                                 |
| `setup-checklist`          | Setup Checklist          | build    | #169                  | First run                                                 |
| `permission-priming`       | Permission Priming       | build    | #168                  | Before the push prompt                                    |
| `welcome-screen`           | Welcome Screen / Modal   | build    | #169                  | First run                                                 |
| `whats-new`                | What's New               | skip     | -                     | Single-user apps; first run is covered by the cards above |
| `splash-screen`            | Splash Screen            | skip     | -                     | Single-user apps; first run is covered by the cards above |
| `social-sign-in`           | Social Sign-in           | skip     | -                     | Single-user apps; first run is covered by the cards above |
| `terms-agreement`          | Terms Agreement          | skip     | -                     | Single-user apps; first run is covered by the cards above |
| `profile-setup`            | Profile Setup            | skip     | -                     | Single-user apps; first run is covered by the cards above |
| `system-permission-dialog` | System Permission Dialog | build    | #168                  | Same card                                                 |
| `permission-recovery`      | Permission Recovery      | build    | #168                  | Same card                                                 |
| `limited-access`           | Limited Access           | skip     | -                     | Single-user apps; first run is covered by the cards above |

## Sign-up and login (`auth`, 9)

| Slug                 | Pattern            | Decision | Kit component or card | Reason                         |
| -------------------- | ------------------ | -------- | --------------------- | ------------------------------ |
| `login-form`         | Login Form         | skip     | -                     | Sign-in belongs to shared-auth |
| `signup-form`        | Signup Form        | skip     | -                     | Sign-in belongs to shared-auth |
| `email-verification` | Email Verification | skip     | -                     | Sign-in belongs to shared-auth |
| `password-reset`     | Password Reset     | skip     | -                     | Sign-in belongs to shared-auth |
| `two-factor-auth`    | Two-Factor Auth    | skip     | -                     | Sign-in belongs to shared-auth |
| `account-deletion`   | Account Deletion   | skip     | -                     | Sign-in belongs to shared-auth |
| `passkey-login`      | Passkey Login      | skip     | -                     | Sign-in belongs to shared-auth |
| `magic-link`         | Magic Link         | skip     | -                     | Sign-in belongs to shared-auth |
| `active-sessions`    | Active Sessions    | skip     | -                     | Sign-in belongs to shared-auth |

## Settings and permissions (`settings`, 7)

| Slug                    | Pattern               | Decision | Kit component or card | Reason                            |
| ----------------------- | --------------------- | -------- | --------------------- | --------------------------------- |
| `settings-list`         | Settings List         | build    | #167                  | Settings                          |
| `notification-settings` | Notification Settings | build    | #167                  | Settings                          |
| `theme-switcher`        | Theme Switcher        | have     | layout/theme-toggle   | In the kit                        |
| `language-picker`       | Language Picker       | skip     | -                     | Not needed beyond the cards above |
| `privacy-settings`      | Privacy Settings      | skip     | -                     | Not needed beyond the cards above |
| `connected-accounts`    | Connected Accounts    | skip     | -                     | Not needed beyond the cards above |
| `cookie-consent-banner` | Cookie Consent Banner | skip     | -                     | Not needed beyond the cards above |

## Empty and error (`empty-error`, 11)

| Slug                | Pattern           | Decision | Kit component or card          | Reason                            |
| ------------------- | ----------------- | -------- | ------------------------------ | --------------------------------- |
| `empty-state`       | Empty State       | have     | ui/empty-state                 | In the kit                        |
| `error-state`       | Error State       | build    | #141                           | Error screens                     |
| `no-results`        | No Results        | build    | #140                           | Empty variants                    |
| `offline-state`     | Offline State     | build    | #141                           | Error screens                     |
| `not-found-page`    | 404 Page          | build    | #141                           | Error screens                     |
| `permission-denied` | Permission Denied | build    | #141                           | Error screens                     |
| `maintenance-page`  | Maintenance Page  | skip     | -                              | Not needed beyond the cards above |
| `no-filter-results` | No Filter Results | have     | empty-states (NoFilterResults) | In the kit                        |
| `all-caught-up`     | All Caught Up     | skip     | -                              | Not needed beyond the cards above |
| `emptied-state`     | Emptied State     | build    | #140                           | Empty variants                    |
| `locked-content`    | Locked Content    | skip     | -                              | Not needed beyond the cards above |

## Risky actions and undo (`risky-actions`, 7)

| Slug                 | Pattern                  | Decision | Kit component or card                          | Reason                    |
| -------------------- | ------------------------ | -------- | ---------------------------------------------- | ------------------------- |
| `edit-conflict`      | Edit Conflict Resolution | have     | edit-history/edit-conflict-notice              | Load theirs or keep mine  |
| `type-to-confirm`    | Type to Confirm          | have     | type-to-confirm                                | Destructive confirm       |
| `trash`              | Trash                    | have     | trash                                          | Restore instead of delete |
| `autosave-indicator` | Autosave Indicator       | have     | inline-edit                                    | Inline edit               |
| `unsaved-changes`    | Unsaved Changes Warning  | have     | unsaved-changes                                | Leave guard               |
| `bulk-actions`       | Bulk Actions             | have     | table/data-table (selectable)                  | Bulk bar                  |
| `version-history`    | Version History          | have     | edit-history/version-history; revision-history | Text versions, restore    |

## Leaving and coming back (`leave-return`, 7)

| Slug                        | Pattern                   | Decision | Kit component or card | Reason                                                                  |
| --------------------------- | ------------------------- | -------- | --------------------- | ----------------------------------------------------------------------- |
| `session-timeout`           | Session Timeout Warning   | skip     | -                     | Session handling belongs to shared-auth; update prompts are not planned |
| `resume-prompt`             | Resume Prompt             | skip     | -                     | Session handling belongs to shared-auth; update prompts are not planned |
| `subscription-cancellation` | Subscription Cancellation | skip     | -                     | Session handling belongs to shared-auth; update prompts are not planned |
| `dormant-account`           | Dormant Account Notice    | skip     | -                     | Session handling belongs to shared-auth; update prompts are not planned |
| `update-prompt`             | Update Prompt             | skip     | -                     | Session handling belongs to shared-auth; update prompts are not planned |
| `pause-subscription`        | Pause Subscription        | skip     | -                     | Session handling belongs to shared-auth; update prompts are not planned |
| `welcome-back`              | Welcome Back              | skip     | -                     | Session handling belongs to shared-auth; update prompts are not planned |
