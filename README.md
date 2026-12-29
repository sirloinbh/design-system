# design-system

Shared design system for the sirloinbh app portfolio: tokens, the UI kit, UI and UX guidelines, and a Storybook showcase. The decision record is [ADR-0031](https://github.com/sirloinbh/project-standards/blob/main/docs/adr/0031-design-system-repository.md) in project-standards; the move plan is [docs/design-system-move.md](https://github.com/sirloinbh/project-standards/blob/main/docs/design-system-move.md).

Status: the tokens package (#1165) and the UI kit (#1166) are here. Documents, checks and the delivery to the apps move card by card (#1154 to #1157); until the delivery moves, project-standards still holds its own copies.

## How the apps receive changes

design-system is the source. The project-standards sync delivers the UI files to each app from a **pinned design-system release**, with per-app values and the same hash drift check. design-system never opens pull requests in app repositories, and apps install no new package for it. `@sirloinbh/design-tokens` keeps its own name and registry (GitHub Packages).

## Layout of the kit

- `src/` is delivered to `frontend/src/` in an app, and `public/` to `frontend/public/`. The paths below them stay the same (`components/ui`, `components/layout`, `lib`), so the files the apps receive do not change.
- Files ending in `.tmpl` are templates: the sync renders them per app (app list, dark-only flag, AI shell flag, root domain). `npm run render:dev` writes them next to the templates with sample values so lint, types and tests can import them. The generated files are git-ignored and are not part of a release.
- `test/setup.ts` is the test setup of this repository only. It is not delivered; the apps get theirs from project-standards (`templates/vitest`).
- Not here, on purpose: `sign-in.tsx` (needs the private `@sirloinbh/auth-client`) and the service worker files (they belong to the app's PWA files). They stay in project-standards.

## Work here

| Command                                             | What it does                                                                                                                                           |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm ci`                                            | Install the pinned dev dependencies. Needs `NODE_AUTH_TOKEN` with `read:packages` for the `@sirloinbh/*` packages                                      |
| `npm run check`                                     | Lint, format check, typecheck, unit tests, secret scan, supply-chain scan, relative links in the Markdown files. CI runs the same                      |
| `npm run lint`, `format:check`, `typecheck`, `test` | The parts of `check` (`lint`, `typecheck` and `test` run `render:dev` first)                                                                           |
| `npm run storybook`                                 | Open the showcase on port 6006                                                                                                                         |
| `npm run showcase:test`                             | Build the showcase and run the browser checks. Screenshots are compared only in CI or the container ([docs/showcase-tests.md](docs/showcase-tests.md)) |
| `npm run delivery`                                  | Copy the files the apps receive from `src/` to `delivery/ui/`. Run it after a change in `src/`; stage new files first                                  |
| `npm run tokens`, `tokens:docs`                     | Build the token package files and docs from `tokens/tokens.json`                                                                                       |

A change reaches the apps through a release: [docs/release.md](docs/release.md).

## Documents

- [docs/guidelines.md](docs/guidelines.md): the single list of design rules, each with the check that enforces it, plus the component API conventions.
- [docs/review-checklist.md](docs/review-checklist.md): the checklist for design-system pull requests.
- [docs/design-system.md](docs/design-system.md): the screen rules every app follows.
- [docs/layout.md](docs/layout.md): the common app shell, menu order and responsive rules.
- [docs/ui-components.md](docs/ui-components.md): the shared component list, touch targets, cursor, pick-instead-of-type rules.
- [docs/atlas-map.md](docs/atlas-map.md): every UI Pattern Atlas pattern with a decision (have, build or skip) and the card that builds it.
- [docs/design-tokens.md](docs/design-tokens.md): the token values.
- [docs/screen-text-check.md](docs/screen-text-check.md): English-only screen text.
- [docs/adr/](docs/adr/): UI decisions moved from project-standards (ADR-0001 to ADR-0004). Later decisions are numbered from ADR-0005.

## Rules

- Work follows the project-standards procedure: an issue in `sirloinbh/project-standards` (card numbers in this repository's PRs refer to it), a branch `<type>/<issue-number>-<slug>`, a commit and a `docs/changes/<issue-number>-<slug>.md` record together, a pull request from the template, and a merge commit. `main` is protected: a pull request is required.
- Design rules: [AGENTS.project.md](AGENTS.project.md).
- Agent instructions: [AGENTS.md](AGENTS.md). The full set arrives later through the central sync (#1163).
