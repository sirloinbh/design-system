# Packages without known vulnerabilities (#457)

Release: none

- Issue: [sirloinbh/design-system#457](https://github.com/sirloinbh/design-system/issues/457)
- `npm audit` reported 6 packages, two of them critical. None could be used against this repository; the reasons per advisory are in the issue. It now reports 0.
- vite, react-router and the lint plugin move to the versions the apps use (`versions.json` in project-standards). react-router stays at 8.5.1 and not the newer 8.5.5: 8.5.1 has both fixes, and one version everywhere is the rule.
- cross-spawn, minimatch and path-scurry come through other packages, so only the lockfile changes.
- `overrides` in `package.json` raises glob under `@joshwooding/vite-plugin-react-docgen-typescript` 0.7.0, which asks for glob 13; glob 13 has no fixed version. Remove the override when Storybook brings version 0.9.1 or newer of that plugin, which does not use glob. The built showcase documents the same number of components as before.
- The install ran with `--before 2026-12-16`, so no package younger than 14 days came in.

| Package                  | Before         | After   | Released   | License       |
| ------------------------ | -------------- | ------- | ---------- | ------------- |
| vite                     | 6.4.5          | 6.4.6   | 2026-11-09 | MIT           |
| react-router             | 8.4.0          | 8.5.1   | 2026-10-27 | MIT           |
| eslint-plugin-jsx-a11y-x | 0.2.0          | 0.2.1   | 2026-12-02 | MIT           |
| cross-spawn              | 7.0.6          | 7.1.2   | 2026-11-29 | MIT           |
| minimatch                | 10.2.6, 11.0.9 | 11.0.13 | 2026-12-12 | BlueOak-1.0.0 |
| glob                     | 13.0.7         | 14.0.9  | 2026-12-08 | BlueOak-1.0.0 |
| path-scurry              | 2.0.2          | 3.0.3   | 2026-11-29 | BlueOak-1.0.0 |
