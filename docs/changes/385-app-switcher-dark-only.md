# The app switcher and the dark-only variant run in tests and the showcase (#385)

Release: patch

- Issue: [sirloinbh/design-system#385](https://github.com/sirloinbh/design-system/issues/385)
- The sample app list has two apps, one named `design-system`. The app switcher tests ran nowhere in this repository before; now they run, and the Shell stories show the switcher with the current app marked.
- `npm test` has a second project, `dark-only`: the theme, app shell and settings tests run again with `DARK_ONLY` set to true, the way a dark-only app has it.
- The test for "no other app" replaces the list, so it runs in every app too.
- The Default and Adaptive navigation stories passed a second switcher and theme button to the shell, which already draws both. They no longer do.
- Release is `patch` because `app-switcher.test.tsx` is delivered. No component changes.
