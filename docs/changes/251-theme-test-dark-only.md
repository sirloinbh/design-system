# #251 Theme switcher tests skip in a dark-only app

Release: patch

The two `ThemeSwitcher` tests in `settings-list.test.tsx` expect the light, dark and system choices and "System" selected at the start. In a dark-only app (`DARK_ONLY` in `theme-config`) `readTheme()` returns `dark`, so the test failed in workout-memo's release check for 1.4.0. They now use `test.skipIf(DARK_ONLY)`, like the other theme tests.
