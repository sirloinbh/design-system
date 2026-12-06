import type { Meta, StoryObj } from '@storybook/react-vite';

import { AutosaveIndicator } from '../../src/components/inline-edit/autosave-indicator';
import { InlineEdit } from '../../src/components/inline-edit/inline-edit';

const meta = {
  id: 'components-inline-edit',
  title: 'Components/Text input/Inline edit',
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Reading: Story = {
  render: () => <InlineEdit label="Name" value="Bench press" onSave={() => {}} />,
};

export const Empty: Story = {
  render: () => <InlineEdit label="Name" value="" placeholder="Add a name" onSave={() => {}} />,
};

export const Indicator: Story = {
  render: () => (
    <div className="grid gap-2">
      <AutosaveIndicator status="saving" />
      <AutosaveIndicator status="saved" />
      <AutosaveIndicator status="error" onRetry={() => {}} />
    </div>
  ),
};
