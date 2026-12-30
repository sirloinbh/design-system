# One Delete button in a swipe row that has its own (#463)

Release: minor

- Issue: [#463](https://github.com/sirloinbh/design-system/issues/463)
- `SwipeToDelete` takes `hasOwnDelete`. While the row is closed, the button behind it is `inert`: not in the tab order and not read. A drag opens the row and the button works as before.
- Without the prop nothing changes, so a list with no other Delete stays usable by keyboard.

## Verification

- `touch-actions.test.tsx`: closed, opened and closed again with the prop, and without it.

## Follow-up

- After the release, health-log sets it in the visit and medicine rows (sirloinbh/health-log#581).
