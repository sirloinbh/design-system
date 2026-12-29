# InlineEdit leaves focus where the person moved it (#371)

- Issue: [#371](https://github.com/sirloinbh/design-system/issues/371)

Release: patch

- `InlineEdit` always moved focus back to its edit button when an edit ended, also after the person had left the field by Tab or a click. Typing in the next field was lost, a slow save even later.
- Now it moves focus only when focus is still inside the component, or on something around it (the page, or the dialog that caught focus when the field closed). On any other control it stays, also when the save was started with Enter and the person moved on while it ran.
- Tests: Tab and click to another field with an unchanged, a saved and an async value; Enter with an async save; Escape and Enter inside a focus-trapping dialog.
