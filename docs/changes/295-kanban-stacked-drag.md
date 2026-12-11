# #295 Drag between stacked Kanban columns

Release: none (goes into the next patch)

On a phone `KanbanBoard` stacks its columns, but a pointer drag chose the target column from the x position only. Every stacked column covers the same x range, so every drag landed in the first column. `columnFromPoint` now also takes `y`: the sideways distance still decides first (side-by-side columns behave as before) and the vertical distance breaks the tie. Tests cover stacked and side-by-side columns; the delivered copy is regenerated.
