# Overlays open and close without motion when the device asks for it (#449)

Release: patch

- Issue: [sirloinbh/design-system#449](https://github.com/sirloinbh/design-system/issues/449)
- With "reduce motion" on, dialogs, sheets, drawers, menus, selects, popovers, tooltips, hover cards and their backdrops now appear and disappear at once. All nine overlays ran their animation before, opening and closing.
- The reason: `data-[state=open]:animate-in` is a more specific CSS rule than `motion-reduce:animate-none`, so the plain class never won. Some overlays had no such class at all. It is now `motion-reduce:animate-none!` on each of them.
- `showcase/tests/reduced-motion.pw.ts` opens and closes every overlay in a browser with the setting on and fails when any animation starts.
- Without the setting nothing changes.
