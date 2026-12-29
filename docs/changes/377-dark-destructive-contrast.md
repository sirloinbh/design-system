# Every text color is readable on its background (#377)

Release: patch

- Issue: [sirloinbh/design-system#377](https://github.com/sirloinbh/design-system/issues/377)
- White text on the dark destructive red was 2.89:1, which `SwipeToDelete` showed as it is. Dark `--destructive-foreground` is now near-black (6.84:1), the way `success` and `warning` already work. The red itself stays, because it is also the color of error text on the dark page.
- `Button` and `Badge` drop `dark:bg-destructive/60`: the pair passes on its own. A destructive button in dark mode is now a lighter red with dark text.
- The token test now checks every `X` and `X-foreground` pair with the oklch function of the showcase. It found one more: light `--muted-foreground` on `--muted` was 4.34:1 and is now 4.64:1.
- A story shows an open row, so the browser scan sees the Delete button.
- Needs `@sirloinbh/design-tokens` 1.3.0. With an older version a destructive button in dark mode has white text on the lighter red (2.89:1). The user pushes that tag before the kit release after 1.12.0.

## Verification

- Contrast of every pair in both modes, computed from `tokens/tokens.json`: the lowest is 4.64:1.
