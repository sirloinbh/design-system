# AppShell option for apps with their own bottom tab bar (sirloinbh/project-standards#1487, #1497)

Release: minor

## Why

study-log, cert-manager, workout-memo and money-ledger mount their own fixed bottom tab bar next to `AppShell`. The shell still showed its header menu button on the phone (two ways to open one menu), and every short phone page scrolled by the bar's height because the app had to add a spacer after the shell.

## Changes

- `navigation="bottom-tabs"` on `AppShell`: the app mounts the bar (3.5rem tall). The sidebar stays from md, the header menu button is hidden under md, and the shell mounts no bar of its own.
- Under md, in `bottom-tabs` and `adaptive`, the content column gets `max-md:pb-[calc(3.5rem+env(safe-area-inset-bottom))]` and the footer drops its own bottom inset (`max-md:pb-4`). The padding sits inside the column's min height, so a short page is exactly one screen tall. `adaptive` used to pad the footer by 5rem, which made short pages scroll too.
- The default `sidebar` mode is unchanged.
- `src/components/layout/app-shell.test.tsx`: both new modes and the default.
- `docs/ui-components.md`: the option.

## After the release

An app that has its own bar sets `navigation="bottom-tabs"` and deletes its spacer element after the sync.

## Verification

`npm run check`.
