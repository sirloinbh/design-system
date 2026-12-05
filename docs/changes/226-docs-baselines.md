# #226 No screenshots of docs pages in the showcase tests

Release: none

Docs pages no longer have visual baselines, so editing one changes no image and parallel pull requests stop conflicting on them.

## Change

| File                             | Content                                                                                                   |
| -------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `showcase/tests/stories.pw.ts`   | The screenshot is taken only for stories; docs pages keep the accessibility, 12px and English-only checks |
| `showcase/tests/__screenshots__` | The 24 `*--docs-*` baselines are removed                                                                  |
| `docs/showcase-tests.md`         | Says screenshots are for stories                                                                          |

## Notes

- Component stories already cover the visuals. An open PR that changes a docs baseline resolves the conflict by taking this deletion.
