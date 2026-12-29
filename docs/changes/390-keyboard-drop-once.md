# Sortable and KanbanBoard report a keyboard move once, on drop (#390)

- Issue: [#390](https://github.com/sirloinbh/design-system/issues/390)

Release: patch

- Every arrow key called `onChange`, and Escape called it again with the old arrangement. An app that saves on `onChange` wrote each step (job-hunt: each stage a card passed), and Escape was one more write.
- Keyboard moves are now a draft inside the component, as pointer moves already were. `onChange` is called once, on Space or Enter, and only when the arrangement changed. Escape drops the draft and calls nothing.
- Leaving the grip still drops the item where it is. Tab did that before; pressing somewhere else on the page now does it too, because an open draft is no longer saved by itself. Switching to another window keeps the item picked up.
- A pointer drag that starts while a keyboard move is open drops that move first.
- Tests cover a move over several columns, Escape, leaving the grip, and the pointer case.
