import type { Meta, StoryObj } from '@storybook/react-vite';

import { OfflineBanner } from '../../src/components/offline-banner/offline-banner';

// `AppShell` renders the banner under the top bar. The browser decides when it shows, so the stories force the two visible states
// by dispatching the same events the browser does.
const meta = {
  id: 'components-offlinebanner',
  title: 'Components/Feedback/OfflineBanner',
  component: OfflineBanner,
} satisfies Meta<typeof OfflineBanner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Offline: Story = {
  decorators: [
    (Story) => {
      Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false });
      return <Story />;
    },
  ],
};

export const BackOnline: Story = {
  name: 'Back online',
  args: { backOnlineMs: 3_600_000 },
  decorators: [
    (Story) => {
      Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false });
      queueMicrotask(() => {
        Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => true });
        window.dispatchEvent(new Event('online'));
      });
      return <Story />;
    },
  ],
};
