# toastWithUndo: delete first, restore on undo (#364)

Release: patch

- Issue: [sirloinbh/design-system#364](https://github.com/sirloinbh/design-system/issues/364)
- The comment of `toastWithUndo` and `docs/ui-components.md` told apps to call the delete API in `onExpire`. That call is lost when the page closes or reloads while the toast is open.
- Both now give the flow of `docs/trash-recipe.md`: the delete already happened, and Undo restores. `onExpire` is for local cleanup only.
- No behaviour changes. No story uses `onExpire`.
