# design-tokens 1.2.0, and its content cannot change under a version (#351)

- Issue: [#351](https://github.com/sirloinbh/design-system/issues/351)

Release: none

(No kit file changes. The token package has its own version and tag.)

## What the apps are missing

The 1.1.1 installed in mock-trading from the registry has the same CSS as the tag `design-tokens/v1.1.1`. Compared with it, main added without a new version:

| Kind      | Names                                                                                             |
| --------- | ------------------------------------------------------------------------------------------------- |
| Colors    | `--destructive-foreground`, `--overlay` and their `--color-*` names                               |
| Utilities | `text-stat`, `text-title`                                                                         |
| Motion    | `--ease-in`, `--ease-out`, `--ease-in-out`, `--ease-spring`, `--stagger-step`, `--slide-distance` |

No existing value changed, so the version is minor.

## Changes

- `packages/design-tokens`: 1.2.0 with a changelog entry.
- `scripts/package-guard.mjs` compares the shipped files and the exports with `scripts/package-hashes.json`, which has one hash per version. `--record` writes the hash of a new version and refuses a version that is already tagged.
- The pin PR text says which token version the kit release needs, and `docs/release.md` explains the order.

## After the merge

The owner pushes `design-tokens/v1.2.0`. Then `versions.json` in project-standards is raised, and each app gets it through its sync PR with a lockfile commit.
