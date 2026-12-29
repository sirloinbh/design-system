# The top bar fits a phone with the account menu and the AI button (#389)

- Issue: [#389](https://github.com/sirloinbh/design-system/issues/389)

Release: minor

## Measured first

In Chrome with touch, the old bar with menu, home, search, account, AI and theme needs 344px. The showcase knows only one app, so it has no app switcher; in an app that adds 52px, about 396px in all. That is wider than a 360px or 375px phone.

## Changes

- Under 768px the app switcher and the theme menu leave the top bar. The menu sheet has both under the pages: a list of the apps with the current one marked, and the theme as a segmented control.
- `navigation="adaptive"` and `"bottom-tabs"` have no menu button on a phone. There an "Apps and theme" button in the bar opens the same sheet. An app with one app and no theme choice does not get it.
- From 768px up nothing changes.
- A sheet opened by that button, or by the tab bar's "More", now returns focus to it. Before, focus was lost, because the sheet's own trigger is hidden in those modes.
- New story "Full top bar", and `showcase/tests/top-bar.pw.ts`: with every control the bar fits 320, 360 and 375px touch screens in all three navigation modes.

## For the apps

- No code change. On a phone the theme and the other apps are one tap further away. A browser test of an app that presses "Theme" or "Switch app" at a phone width has to open the menu first.
- An app that puts more than two controls of its own in `actions` has to check its bar itself.
