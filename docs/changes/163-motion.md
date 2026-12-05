# #163 Motion tokens and page, expand and stagger transitions

- Issue: [#163](https://github.com/sirloinbh/design-system/issues/163)
- Branch: `feat/163-motion`
- Related: epic #123, sirloinbh/project-standards#1330, the [atlas map](../atlas-map.md)
- Release: minor

Transitions share duration and easing tokens, and four small components use them, so apps stop writing their own.

## Changes

| File                                                                                                                                           | Content                                                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tokens/tokens.json`, `scripts/build-tokens.mjs`, `scripts/build-token-docs.mjs`, `packages/design-tokens/tokens.css`, `docs/design-tokens.md` | New motion tokens: `--ease-in`, `--ease-out`, `--ease-in-out`, `--ease-spring`, `--stagger-step` (40ms) and `--slide-distance` (0.5rem). The stagger step is 0 under reduced motion. The first three equal Tailwind's own `ease-in`, `ease-out` and `ease-in-out`. Existing values are unchanged |
| `src/components/motion/reveal.tsx`                                                                                                             | `Reveal` (fade, four slides, pop with the spring), `Stagger` (one step per child, at most 8, `as="ul"` keeps list semantics) and `PageTransition` (remounts on a new `routeKey`, enter only)                                                                                                     |
| `src/components/motion/collapse.tsx`                                                                                                           | `Collapse`: a 0fr to 1fr grid row, `inert` and `aria-hidden` when closed, the trigger stays with the caller                                                                                                                                                                                      |
| `src/components/motion/motion.test.tsx`                                                                                                        | 7 tests: classes and tokens, delay and cap, list semantics, remount on a new key, inert state                                                                                                                                                                                                    |
| `stories/Components/Motion.stories.tsx`, `docs/ui-components.md`, `docs/ui-spec.md`, `docs/atlas-map.md`, `delivery/`                          | Stories, the "Motion" guide and spec sections, seven atlas rows now `have`                                                                                                                                                                                                                       |

## Notes

- No library: the animation classes come from `tw-animate-css`, which the apps already load. Every animated class has a `motion-reduce:` removal, and the tokens zero the durations.
- `micro-interaction` stays `skip` (decorative). `reduced-motion` is built in #162 as a rule and a helper.
- The `@sirloinbh/design-tokens` package changes (new variables only); it needs a release with the kit's 1.4.0. The release is a user step.
