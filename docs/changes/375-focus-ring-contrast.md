# The focus ring and control borders reach 3:1 (#375)

Release: minor

- Issue: [sirloinbh/design-system#375](https://github.com/sirloinbh/design-system/issues/375)
- Focus ring: `--ring` and `--sidebar-ring` have new values, and every control uses them at full strength. Before, the ring was at 50 % and had 1.54:1 in light and 1.87:1 in dark.
- A destructive button has the same ring as other buttons. The Delete button of `SwipeToDelete` is clipped by its row, so it draws a line in its text color a little inside the red.
- Control border: `--input` is at least 3:1 in both modes. Dividers, cards and the removable chips keep `--border`.
- An invalid field in focus shows the full red ring.
- The faint fill of dark fields was made from `--input`; it is now `bg-foreground/5` and looks the same.
- A token test computes the contrast on every surface, and a second test stops a faded ring from coming back.
- The values are in `@sirloinbh/design-tokens` 1.3.0, which is not published yet.
