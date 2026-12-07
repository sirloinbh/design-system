# #264 Chart brushing: hide the total, and brush a line chart

Release: minor

`BrushChart` has two new options. `showTotal={false}` leaves the sum out of the status line ("Mon to Wed: 3 bars"), for values that cannot be added (a lab result, a weight). `variant="line"` draws the values as a line through one dot per position instead of bars; each position is still a button, so the drag, click, Shift+click, Shift+arrow, Escape and Clear all work as before, and the status line says "points". A missing value has no dot and splits the line. Both default to the old behaviour. Tests cover both; docs/ui-spec.md names them.
