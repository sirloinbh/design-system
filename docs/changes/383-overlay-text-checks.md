# The text checks see overlays and docs pages (#383)

Release: none

- Issue: [sirloinbh/design-system#383](https://github.com/sirloinbh/design-system/issues/383)
- The 12px and English-only checks of the showcase test looked inside the story root only. Dialogs, menus and toasts open outside it, and docs pages have another root, so there both checks compared nothing with nothing and passed.
- Both now read every visible text on the page. The test also fails when it finds no text. 13 stories have none (icon buttons, skeletons, empty pickers) and are listed by name.
- Nothing had to be fixed: all 301 stories and docs pages pass the wider checks.

## Verification

- A probe with the same check over all 301 entries, light at 360px.
- The check reports an 11px text put into an open dialog, and Hangul put into a docs page.
