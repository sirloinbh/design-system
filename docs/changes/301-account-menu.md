# #301 AccountMenu component

- Issue: [sirloinbh/design-system#301](https://github.com/sirloinbh/design-system/issues/301)
- Branch: `feat/301-account-menu`
- Source card: sirloinbh/project-standards#1596 (ADR-0033 section 2)

Release: minor

## Changes — 2026-12-15

- New `AccountMenu` (`src/components/account-menu/`): an avatar button that opens a menu with the name, email and plan, a "My account" link and "Sign out". Props: `name`, `email`, `plan?`, `image?`, `accountHref`, `onSignOut`, `className?`.
- Initials when there is no picture or it fails to load (the email gives them when the name is empty). The avatar is hidden from screen readers; the button is named "Account menu for <name>".
- Keyboard and focus come from `DropdownMenu` (Enter or Space opens, arrows move, Escape closes and returns focus). The button is 40px, 48px on touch.
- Tests, stories (`Layout/AccountMenu`), `docs/ui-spec.md` and `docs/layout.md` rows, and the delivery mirror.
- Apps get it with the next release (the tag is a user step). Putting it into each app's top bar is project-standards#1597.

## Verification

- `npm run check` (lint, typecheck, tests, delivery check, Storybook build); screenshot baselines are written by the showcase CI.
