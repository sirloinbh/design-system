# LevelResultEntry focuses the wrong field and shows its hint only with a preview (#471)

Release: patch

- Issue: [sirloinbh/design-system#471](https://github.com/sirloinbh/design-system/issues/471)
- When a save is refused, focus moves to the first wrong field of `LevelResultEntry`, and a screen reader reads its message. Before, focus stayed on "Save result" and the message was not read.
- "Enter a value to see its status." shows only when the app passes `previewStatus`. Without it no status ever appears, for example on the setup screen of the Level page. "Save result" stays on the right.
- Apps change nothing. They get this with the next release.
