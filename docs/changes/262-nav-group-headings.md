# #262 AppShell: group headings in the sidebar navigation

Release: minor

`NavItem` has a new optional `group`. Neighbouring items with the same `group` share one heading in the sidebar and the menu sheet (a `role="group"` named by the heading); items without a group render exactly as before, so a flat list is unchanged. The bottom tab bar and the navigation rail ignore `group`.

## Why

plan-routine#409 groups 13 pages as Do, Plan and Review. The managed AppShell took only a flat list, so the app could only order the pages.

## Change

| File                                       | Content                                                            |
| ------------------------------------------ | ------------------------------------------------------------------ |
| `src/components/layout/nav-item.ts`        | `group?: string \| undefined` on `NavItem`                         |
| `src/components/layout/app-shell.tsx`      | `NavList` splits the items into runs and renders a heading per run |
| `src/components/layout/app-shell.test.tsx` | Test for headings in the sidebar and the sheet, and the flat list  |
| `docs/layout.md`                           | One line on `group`                                                |
| `delivery/`                                | Regenerated copy                                                   |
