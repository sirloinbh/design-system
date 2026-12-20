# #307 SwipeToDelete no longer swallows clicks inside the row

Release: patch

Since 1.9.0 `SwipeToDelete` captured the pointer on every press, which retargeted the release and stopped clicks on a button, link, input or `summary` inside the row. It now captures the pointer only at the first clear horizontal move (more than 8 px and wider than tall). A press that never becomes a drag is forgotten when the pointer leaves the row. Apps can drop their local workarounds (workout-memo#690, health-log#498). One new test (a button inside the row) and the capture test updated; the delivered copy is regenerated.
