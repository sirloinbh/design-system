# A calendar day says what it holds (#376)

Release: patch

- Issue: [sirloinbh/design-system#376](https://github.com/sirloinbh/design-system/issues/376)
- In a `MonthCalendar` with `onSelect`, a day button was named by the date alone, so a screen reader never read what `renderDay` draws. The button is now named by its content: the full date, then the drawn text ("November 12, 2026 3 entries").
- Chose this over a `dayLabel` prop: the content is announced without any app change.
- A day without content keeps its old name. An app test that looks up a day with content by the exact date needs the longer name.

## Verification

- The `renderDay` test finds the day by the date and its content. The "With day content" story already shows such days, so the accessibility scan covers them.
