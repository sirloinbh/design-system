# Changelog

## 1.3.0

Some colors changed so that every text and background pair reaches 4.5:1, and the focus ring and control borders reach 3:1. No name was added or removed.

- Dark `--destructive-foreground` is now near-black, like the text on success and warning: 6.84:1 on `--destructive` instead of 2.89:1 (design-system#377). The shared Button and Badge no longer dim their red in dark mode, so the design-system release after 1.12.0 needs this version.
- Light `--muted-foreground` is slightly darker: 4.64:1 on `--muted` instead of 4.34:1 (design-system#377).
- `--ring` and `--sidebar-ring` are stronger, and the default outline of the page uses them at full strength instead of 50 % (design-system#375).
- `--input`, the border of a control, reaches 3:1 in both modes and is no longer transparent in dark mode. Dividers and cards keep the light `--border`. An app that used `bg-input/30` as a fill gets a lighter fill; use `bg-foreground/5` (design-system#375).

## 1.2.0

Only additions; no existing value changed. An app needs this version for the shared UI since design-system 1.1.0 (colors, text styles) and 1.4.0 (motion). With 1.1.1 these names are missing, so for example the text of a destructive button or badge took the color around it and could not be read on the red.

- Colors: `--destructive-foreground` (`text-destructive-foreground`), the text on `--destructive`, and `--overlay` (`bg-overlay`), the layer behind dialogs and sheets (#69).
- Text styles: the utilities `text-stat` for a large number and `text-title` for a card title (#69).
- Motion: `--ease-in`, `--ease-out`, `--ease-in-out`, `--ease-spring`, `--stagger-step` (0ms with reduced motion) and `--slide-distance` (#163).

## 1.1.1

- The package is now built and released from `sirloinbh/design-system` (moved from `sirloinbh/project-standards`, source commit 25f5651; #1165). The token values, the fonts and the exports are unchanged; only the repository link in `package.json`, the description (now English) and the "Generated file" comment at the top of `tokens.css` and `tailwind.css` changed.

## 1.1.0

- Pretendard is now the official dynamic subset: `fonts/pretendard.css` has 92 `@font-face` rules with `unicode-range`, one per woff2 chunk in `fonts/woff2-dynamic-subset/`, so a page downloads only the chunks its text uses (about 38 kB for Latin text instead of 2.0 MB). Same family name (`Pretendard Variable`), weight range (45-920) and `font-display: swap`; Latin and Hangul render identically (a symbol drawn from a different chunk than the text around it can sit 1 px lower in Chromium). The single `fonts/PretendardVariable.woff2` is removed. The 92 rules add about 15 kB gzip to an app's CSS (health-log: 10.31 -> 25.37 kB gzip), far less than the 2 MB saved. Offline, only chunks already cached render in Pretendard; other characters use the next font in the stack (#989).

## 1.0.0

- First version. Provides the tokens from `design/tokens.json` (#121) as CSS variables and a Tailwind CSS 4 theme. Includes Pretendard Variable 1.3.9 (#65).
- Black-and-white light and dark mode: dark colors that follow the `.dark` class and the system setting, and the `dark:` variant. There are no per-app theme colors (#122, ADR-0008).
