import type { Meta, StoryObj } from '@storybook/react-vite';

import { SessionTimeoutWarning } from '../../src/components/session-timeout/session-timeout-warning';

// A fixed clock freezes the countdown at 1:30, so the screenshots do not change from run to run.
const NOW = new Date('2026-12-23T03:00:00Z').getTime();

const meta = {
  id: 'components-sessiontimeout',
  title: 'Components/Feedback/SessionTimeout',
  component: SessionTimeoutWarning,
} satisfies Meta<typeof SessionTimeoutWarning>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Warning: Story = {
  name: 'Warning',
  args: {
    expiresAt: NOW + 90_000,
    now: () => NOW,
    onExtend: () => undefined,
    onSignOut: () => undefined,
  },
};
