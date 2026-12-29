import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
    // A device clock in UTC: screens must still use the Asia/Seoul service date.
    env: { TZ: 'UTC' },
    // Screen tests slow down a lot when the same PC is busy, and a slow PC is not a failure.
    testTimeout: 15_000,
    projects: [
      {
        extends: true,
        test: {
          name: 'kit',
          include: [
            'src/**/*.test.{ts,tsx}',
            'showcase/**/*.test.{ts,tsx}',
            'scripts/test/**/*.test.mjs',
          ],
        },
      },
      {
        // The tests that depend on the dark-only flag, run again the way a dark-only app has it (#385).
        extends: true,
        resolve: {
          alias: [
            {
              find: /^.*\/theme-config$/,
              replacement: fileURLToPath(
                new URL('./test/theme-config.dark-only.ts', import.meta.url),
              ),
            },
          ],
        },
        test: {
          name: 'dark-only',
          include: [
            'src/lib/theme.test.ts',
            'src/components/layout/app-shell.test.tsx',
            'src/components/settings/settings-list.test.tsx',
          ],
        },
      },
    ],
  },
});
