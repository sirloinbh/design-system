# 401. One accessibility scan at a time in the showcase test

- The accessibility addon of Storybook scans each story by itself after it renders, and axe runs one scan at a time per
  page, so the test's own scan sometimes failed with "Axe is already running".
- The test now opens each story with the addon set to manual (`a11y.manual`). The same stories, themes and widths are
  scanned; no retry was added.
- The two Success stories, 15 repeats without retries: 2 of 120 failed with the error before, 0 of 240 after.
