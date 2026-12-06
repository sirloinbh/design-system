import type { Meta, StoryObj } from '@storybook/react-vite';

import { EditConflictNotice } from '../../src/components/edit-history/edit-conflict-notice';
import { VersionHistory } from '../../src/components/edit-history/version-history';

const meta = {
  id: 'components-edithistory',
  title: 'Components/Risky actions and undo/EditHistory',
  decorators: [
    (Story) => (
      <div className="w-[36rem] max-w-full p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Versions: Story = {
  render: () => (
    <VersionHistory
      onRestore={() => {}}
      onView={() => {}}
      versions={[
        { id: 'v3', at: 'Dec 6, 14:30', summary: 'Added the evening section' },
        { id: 'v2', at: 'Dec 5, 09:10' },
        { id: 'v1', at: 'Dec 1, 21:00', summary: 'First draft' },
      ]}
    />
  ),
};

export const Conflict: Story = {
  render: () => (
    <EditConflictNotice changedAt="14:30" onLoadTheirs={() => {}} onKeepMine={() => {}} />
  ),
};
