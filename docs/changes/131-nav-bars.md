# #131 Bottom tab bar, navigation rail and safe area

- Issue: [#131](https://github.com/sirloinbh/design-system/issues/131)
- Branch: `feat/131-nav-bars`
- Related: epic #117, [Atlas map](../atlas-map.md)
- Release: minor

## Changes — 2026-12-04

- `src/components/layout/bottom-tab-bar.tsx`: `BottomTabBar` (`label`, `items`, `more`): a navigation landmark with up to 5 tabs (icon over a label, 56px tall, `aria-current="page"`). With more than 5 items it shows 4 and a "More" button that calls `more.onClick`. It adds the bottom safe-area inset.
- `src/components/layout/navigation-rail.tsx`: `NavigationRail` (`label`, `items`): a 5rem column of icon-over-label links for 768px to 1280px.
- `src/components/layout/safe-area.tsx`: `SafeArea` (`edges`): pads the named edges with the device safe-area insets.
- `src/components/layout/nav-item.ts`: `NavItem` and `useNavActive`, moved out of `app-shell.tsx` so the three bars share one "current page" rule (`activePaths` included). `NavItem` is still exported from `app-shell.tsx`.
- `src/components/layout/app-shell.tsx`: new prop `navigation` (`sidebar`, the default, unchanged; or `adaptive`): tab bar under 768px, rail from 768px, sidebar from 1280px; the header menu button is hidden and "More" opens the menu sheet; the footer gets room for the fixed bar. lane-3's 320px header fix is untouched.
- `src/lib/icons.ts`: `MoreIcon` (the ellipsis).
- Tests for the three components and the shell; stories `Layout/NavigationBars` and `Layout/AppShell` "Adaptive navigation" with baselines; `docs/ui-components.md` section "Navigation bars" (its showcase baseline is updated).
- `delivery/ui/frontend/` regenerated.
- Not in this card: apps adopt it with `navigation="adaptive"` in their own cards; `sidebar-navigation` already existed as the shell sidebar.

## Verification

- `npm run check`; baselines written with the Playwright container command in `docs/showcase-tests.md`.
