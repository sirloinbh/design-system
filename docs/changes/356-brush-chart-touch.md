# BrushChart lets a touch scroll, and a drag ends wherever it is released (#356)

- Issue: [#356](https://github.com/sirloinbh/design-system/issues/356)

Release: patch

- The bars took every touch (`touch-none`) and picked on pointerdown, so a swipe that started on a chart changed the period and did not scroll the page. A moving finger now scrolls, in both directions.
- On a touch screen a tap picks a bar and the next tap extends the range to it; the tap after that starts again. After "Clear", a drag or a change by the app the next tap starts again too.
- Enter, Space and a screen reader's click did nothing on a bar. They now work like a tap.
- A mouse drag released outside the chart kept picking bars on hover. It now ends on any release or cancel in the window, and when the pointer comes back with no button down.
- Mouse dragging is unchanged. A pen still drags, but where the browser scrolls with a pen it takes the drag, because CSS cannot tell a pen from a finger.
