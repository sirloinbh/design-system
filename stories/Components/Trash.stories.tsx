import type { Meta, StoryObj } from '@storybook/react-vite';

import { TrashList } from '../../src/components/trash/trash';

const now = new Date('2026-12-10T00:00:00Z');

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-trash',
  title: 'Components/Risky actions and undo/Trash',
  component: TrashList,
  args: {
    now,
    onRestore: () => {},
    onDeleteForever: () => {},
    items: [
      { id: 'a', label: 'Bench press', deletedAt: '2026-12-09T00:00:00Z' },
      { id: 'b', label: 'Squat', deletedAt: '2026-11-20T00:00:00Z' },
      { id: 'c', label: 'Deadlift', deletedAt: '2026-11-11T00:00:00Z' },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-[36rem] max-w-full p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TrashList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithEmptyTrash: Story = {
  args: { onEmpty: () => {} },
};

export const Empty: Story = {
  args: { items: [] },
};
