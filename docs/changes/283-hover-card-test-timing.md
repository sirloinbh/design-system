# #283 Make the hover card test independent of timing

Release: none

The test "keyboard focus on the link opens the preview, blur closes it" slept a fixed 20 ms after the blur, so it could fail on a busy machine (project-standards#1522). It now waits with `waitFor` until the preview is gone, and still fails if blur stops closing the card. Test only; the delivered copy is regenerated.
