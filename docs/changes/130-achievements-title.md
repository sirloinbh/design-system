# #130 Retitle the Achievements story

- Issue: [#130](https://github.com/sirloinbh/design-system/issues/130)
- Branch: `fix/243-achievements-title`

`stories/Components/Achievements.stories.tsx` merged with #228 while #238 was in flight, with the old `Components/Achievements` title, so `story-categories.test.mjs` failed on main. It now has `id: 'components-achievements'` (the old id, so the baselines keep their names) and the title `Components/Completion and reward/Achievements`.
