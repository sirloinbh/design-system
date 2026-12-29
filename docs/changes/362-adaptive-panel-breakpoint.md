# AdaptivePanel keeps its content when the screen crosses 768px (#362)

- Issue: [#362](https://github.com/sirloinbh/design-system/issues/362)

Release: patch

- The bottom sheet and the side drawer are different components, so a width change while the panel was open (a phone turned sideways, a resized window) unmounted the content and lost a half-filled form. A panel without `open` also closed.
- The layout is now chosen when the panel opens and kept until it closes; the next opening uses the current width. `AdaptivePanel` holds the open state itself when `open` is not passed.
- Tests change the width in both directions with a typed value, with and without `open`.
- Limit: a bottom sheet opened in portrait stays a bottom sheet in landscape until it is closed.
