# A space typed in the list search stays (#386)

- Issue: [#386](https://github.com/sirloinbh/design-system/issues/386)

Release: patch

- With the URL as the field's state, `formatListQuery` trimmed the text on every key, so a space vanished as soon as it was typed and a search of several words could only be pasted.
- `ListToolbar` now keeps the text as typed and shows it while the page's value differs only in spaces around it. A value the page sets itself (the back button, Reset) still wins.
- `formatListQuery` still trims. Every app filters its rows with that value; if it kept the space, `bench ` would match nothing on the way to `bench press`, until each app trimmed for itself.
- Tests type character by character through `formatListQuery` and `parseListQuery`.
