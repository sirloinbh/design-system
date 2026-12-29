# The highlighted option stays in view (#372)

Release: patch

- Issue: [sirloinbh/design-system#372](https://github.com/sirloinbh/design-system/issues/372)
- In `Combobox`, `MultiSelect`, `SearchDialog` and `CommandPalette` the arrow keys moved the highlight below the visible part of the list, so Enter could act on an option nobody saw. One shared hook, `lib/use-scroll-active-option`, scrolls it into view.
- Only a move by key scrolls. Hovering does not, so the list does not slide under the pointer.

## Verification

- A test per component: the arrow key scrolls to the highlighted option, the pointer does not.
