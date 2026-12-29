# TagInput and MultiSelect keep focus and chips (#367)

Release: minor

- Issue: [sirloinbh/design-system#367](https://github.com/sirloinbh/design-system/issues/367)
- After a chip is removed with its button, focus goes to the next chip, to the last one, or to the field when none is left. It fell to the page body before.
- At `maxTags` the `TagInput` field is read-only instead of disabled, so it keeps focus and Backspace still removes a tag. A status line says "Limit of N tags reached"; `limitMessage` changes the text.
- Holding Backspace clears the typed text and stops there. Each chip needs its own key press.

## Verification

- Tests for focus after a removal, the limit and a held Backspace, in both components.
