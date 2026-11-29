# #104 Let a menu item be current on several paths

- Issue: [sirloinbh/design-system#104](https://github.com/sirloinbh/design-system/issues/104)
  Release: minor

## Changes — 2026-11-29

- `NavItem` has an optional `activePaths?: string[]`. The item is also marked as the current page (`aria-current="page"` and the active style) on each of these paths and everything below them, so one item can stand for an area whose pages keep their own addresses (first user: sirloinbh/dev-career-portfolio#293, one "Profile" menu item for five areas). `/a` matches `/a` and `/a/b`, not `/ab`.
- Items without the option behave as before: the same marking by `to` and `end`, the same classes and the same link.
- Internally each item is a `NavEntry` (a router `Link` that sets `aria-current` itself), because `NavLink` cannot be forced to mark a page it does not match.

## Tests

- `app-shell.test.tsx`: marked on the item's own path, on an extra path, below an extra path; not on a similar prefix; the home item stays marked only on `/`.
