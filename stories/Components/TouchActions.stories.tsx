import type { Meta, StoryObj } from '@storybook/react-vite';

import { PullToRefresh } from '../../src/components/touch-actions/pull-to-refresh';
import { SwipeToDelete } from '../../src/components/touch-actions/swipe-to-delete';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-touchactions',
  title: 'Components/Gesture/TouchActions',
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const SwipeRows: Story = {
  render: () => (
    <ul className="rounded-md border">
      {['Lunch 12 USD', 'Train pass 55 USD', 'Coffee 4 USD'].map((entry) => (
        <li key={entry} className="border-b last:border-b-0">
          <SwipeToDelete itemLabel={entry} onDelete={() => {}}>
            <p className="px-3 py-3 text-body-sm">{entry}</p>
          </SwipeToDelete>
        </li>
      ))}
    </ul>
  ),
};

// Focus slides a row open, so the browser scan and the screenshot see the Delete button (#377).
export const OpenRow: Story = {
  render: () => (
    <div className="rounded-md border">
      <SwipeToDelete itemLabel="Lunch 12 USD" onDelete={() => {}}>
        <p className="px-3 py-3 text-body-sm">Lunch 12 USD</p>
      </SwipeToDelete>
    </div>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus();
  },
};

export const PullList: Story = {
  render: () => (
    <PullToRefresh onRefresh={() => Promise.resolve()} className="rounded-md border">
      <p className="px-3 py-3 text-body-sm">Pull this list down on a touch screen to refresh it.</p>
    </PullToRefresh>
  ),
};
