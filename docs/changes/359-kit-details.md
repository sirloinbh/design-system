# Month range, Markdown numbers and faster tables (#359, #361, #366)

Release: patch

- Issues: [#359](https://github.com/sirloinbh/design-system/issues/359), [#361](https://github.com/sirloinbh/design-system/issues/361), [#366](https://github.com/sirloinbh/design-system/issues/366)
- **MonthField** opens on the nearest year inside `min` and `max`. Before, with a range that ended years ago, every month and both year buttons were disabled. Previous is disabled only below `min` and Next only above `max`.
- **Markdown** keeps one list when blank lines stand between its items, and a numbered list counts from its first number.
- **DataTable** filters and sorts only when the rows, the columns, the filter or the sort change, not on a page change or a ticked row. It compares text with one shared `Intl.Collator`. Pass a new `rows` array after a change, as React expects: an array changed in place is not sorted again.
- `formatNumber`, `formatDate`, `formatDateTime`, `serviceToday` and the chart numbers reuse their `Intl` formatters.
