# #326 Show recent times as relative time

- Issue: [#326](https://github.com/sirloinbh/design-system/issues/326)
- Branch: `feat/326-relative-time`
- Parent: #320 UX building blocks for every app

Release: minor

## Changes — 2026-12-23

- `lib/format.ts`: `formatRelative(date, now)` ("just now", "3 min. ago", "2 hr. ago", "yesterday", then the date; future times mirror it) with `Intl.RelativeTimeFormat` in English and the Asia/Seoul service day; `formatDateTime(date)` for the full text.
- New `components/relative-time`: `RelativeTime` is a `<time dateTime>` that refreshes every minute, with the full date and time in the shared `Tooltip` on hover and in `sr-only` text for screen readers.
- Docs: `docs/ui-components.md` "Relative time", `docs/ui-spec.md` RelativeTime; story "Recent".

## Verification

- Tests: every boundary (59/60 seconds, minutes, an hour, hours, yesterday across midnight, older dates, future times, bad input); the component has a machine-readable `dateTime`, updates after a minute, shows the full date on hover and gives it to screen readers.
