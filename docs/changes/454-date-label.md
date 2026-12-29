# The date in the result form has a visible label (#454)

Release: patch

- Issue: [sirloinbh/design-system#454](https://github.com/sirloinbh/design-system/issues/454)
- `LevelResultEntry` shows "Measured on" above the date. Before, only screen readers got that name.
- The name of the field is the same, so tests of an app that look for "Measured on" by role still find one field. A test that looks for the text on the page now finds it too.
