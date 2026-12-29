# LevelResultEntry checks what was typed (#360)

Release: patch

- Issue: [sirloinbh/design-system#360](https://github.com/sirloinbh/design-system/issues/360)
- The form saved a typed future date, a value below `min`, and text such as `0x10` (as 16), because the limits only reached the pickers. It now reads the number with `optionalNumber`, like other forms, and shows a field error for a value below `min` or a date after `today`.
- The status preview shows no badge for a value the form will refuse.

## Verification

- A test types `0x10`, a value below `min` and a future date: each shows its error and nothing is submitted.
