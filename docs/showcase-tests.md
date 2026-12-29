# Showcase tests

CI runs browser checks over the built Storybook (`.github/workflows/showcase-tests.yml`, job `showcase`, in two shards that each run half of the tests, #403). For every story and docs page, in light and dark at 360px and 1280px, it checks:

- **Accessibility**: an axe scan of the page; no serious or critical issue.
- **Text size**: no visible text under 12px (the floor in `AGENTS.project.md`). This and the next check read the whole page, so they also see dialogs, menus and toasts, which open outside the story, and docs pages (#383). A page without any text fails, unless `NO_TEXT` in `showcase/tests/stories.pw.ts` lists it.
- **English only**: no Hangul in the rendered text, except a paragraph, list item, table cell, heading or code block that contains `korean-ok`.
- **Screenshot** (stories only, not docs pages: a docs page is markdown and editing it would change its baseline in every parallel pull request, #226): the page matches the stored baseline in `showcase/tests/__screenshots__/`. A changed or missing baseline fails CI, so a component change shows up as a reviewed image diff in the pull request.

Each test starts when the story is ready: Storybook reports its render as finished and its opening animations have ended (`showcase/tests/story-ready.ts`, #368). A page that loads something after that, as the search page does, must be added to `LOADS_LATER` in that file, or its checks may run too early.

## Run it locally

Screenshots are compared only in the pinned Playwright container, so fonts and Chromium match CI. Build Storybook first, then run the tests in the container (the repository is mounted, so the installed Playwright package is used):

```sh
npm run storybook:build
docker run --rm --ipc=host -v "$PWD:/work" -w /work -e SHOWCASE_VISUAL=1 \
  mcr.microsoft.com/playwright:v1.63.0-noble@sha256:eff16c30e6f3f4af0a03fa4b706120d5e9b0891c344a27d64559aff5900a4a27 \
  node node_modules/@playwright/test/cli.js test
```

Outside CI a missing baseline is written (`updateSnapshots: 'missing'`), so a new story gets its baseline on the first run. Review the new images and commit them with the story. To accept an intended visual change, add `--update-snapshots` to the command above and commit the changed images.

Without the container, `npm run showcase:test` runs the accessibility, text size and English checks only, using the installed Chrome.

## Adding a story

Add the story, run the container command, look at the new baselines, and commit them. The tests read every entry of the built Storybook `index.json`, so no test file changes.

## Story titles and ids (#130)

Component stories are titled `Components/<Atlas category>/<name>`, where the category is a heading of [atlas-map.md](atlas-map.md) (for example `Components/Overlay/ResponsiveModal`), so the showcase sidebar follows the Atlas. Give the default export an `id` of `components-<name>` (the name in lower case, words joined by `-`) next to the title. The id, not the title, names the screenshot baselines and the story links, so moving a story to another category changes nothing else. `scripts/test/story-categories.test.mjs` checks both rules. The page "Guidelines / Atlas coverage" renders the Atlas map: every pattern with its category, decision and the kit component or card behind it.
