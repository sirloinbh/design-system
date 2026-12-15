# #305 AccountMenu retries a new image and links only safe addresses

- Issue: [sirloinbh/design-system#305](https://github.com/sirloinbh/design-system/issues/305)
- Branch: `fix/305-account-menu-hardening`

Release: patch

## Changes — 2026-12-16

- The avatar is keyed by its image address, so a picture that failed to load is tried again when the `image` prop changes.
- "My account" links only to `http:`, `https:` or a path on the site (not `//host`); any other value (`javascript:`, `data:`) becomes `#`.
- Two tests.

## Verification

- `vitest run src/components/account-menu` 11 passed; `tsc --noEmit`, eslint and prettier clean on the folder. CI runs the rest.
