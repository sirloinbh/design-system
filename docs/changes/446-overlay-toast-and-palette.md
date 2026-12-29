# Undo by keyboard over a panel, and a palette that fits a phone (#446, #447)

Release: patch

- Issues: [#446](https://github.com/sirloinbh/design-system/issues/446), [#447](https://github.com/sirloinbh/design-system/issues/447)
- **Undo by keyboard.** Alt+T moves focus to the toasts. While a dialog or sheet was open, its focus trap took the focus back at once. `Toaster` now keeps the trap from seeing focus that moves into the toasts. Focus that moves anywhere else outside the panel is still pulled back.
- **Command palette and search on a phone.** The rows of a `full` dialog stay at the top; before, they shared the spare height and the search field was about 275px tall. The content is never wider than the screen. A text field asks for its own natural width, which depends on the font, so the dialog's column grew past 360px in the CI browser and not in Chrome on a PC.
- Browser tests in `showcase/tests/overlays.pw.ts` cover both.
- Escape still closes the open panel, also while a toast has focus.
