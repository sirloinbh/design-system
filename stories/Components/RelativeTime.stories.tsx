import type { Meta, StoryObj } from '@storybook/react-vite';

import { RelativeTime } from '../../src/components/relative-time/relative-time';

const minutes = (count: number) => new Date(Date.now() - count * 60_000);

const meta = {
  id: 'components-relativetime',
  title: 'Components/Indicators/RelativeTime',
  component: RelativeTime,
  args: { date: minutes(3) },
} satisfies Meta<typeof RelativeTime>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Recent: Story = {
  name: 'Recent',
  render: () => (
    <ul className="space-y-2 text-body-sm">
      <li>
        Saved <RelativeTime date={minutes(0)} />
      </li>
      <li>
        Edited <RelativeTime date={minutes(3)} />
      </li>
      <li>
        Commented <RelativeTime date={minutes(45)} />
      </li>
      <li>
        Created <RelativeTime date="2025-01-05T09:00:00Z" />
      </li>
    </ul>
  ),
};
