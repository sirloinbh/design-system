# BarChart and BrushChart stay readable with many points (#357)

- Issue: [#357](https://github.com/sirloinbh/design-system/issues/357)

Release: patch

- `BarChart` and `StackedBarChart`: the space beside a bar was a fixed 8px per column, so on a phone 31 to 84 daily points left no width for the bars. It is still 4px on each side while columns are wide, and shrinks with the column after that. A bar is at least 1px wide. Every chart in `chart.tsx` shows every nth label, as before, but the label now has the width of n columns instead of one, where it was cut to nothing.
- `BrushChart`: with more than about 11 points the plot was wider than a phone and the page scrolled sideways, and the line no longer met its dots. The plot and its labels now scroll together inside the figure. Bars keep their 24px, because they are buttons a finger has to hit.
- With more than 11 points, labels too long for a 24px column are shown for every nth point. Every point still has its label in its button and in the status line.
- In the line variant the arrow keys moved focus one point short, so Right stayed where it was. Fixed, and Shift+Enter extends the range like Shift+click. Together with Enter and Space from #356 this closes [#354](https://github.com/sirloinbh/design-system/issues/354).
- Stories with 31, 84 and 30 points; `showcase/tests/charts.pw.ts` measures the bars and the overflow at 360px; `touch.pw.ts` swipes and taps on a BrushChart (#356).
