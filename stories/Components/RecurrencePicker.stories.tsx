import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { NO_RECURRENCE, type Recurrence } from '../../src/components/recurrence-picker/recurrence';
import { RecurrencePicker } from '../../src/components/recurrence-picker/recurrence-picker';

const meta = {
  title: 'Components/RecurrencePicker',
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Picker({ initial }: { initial: Recurrence }) {
  const [value, setValue] = useState(initial);
  return <RecurrencePicker value={value} onValueChange={setValue} />;
}

export const Never: Story = { render: () => <Picker initial={NO_RECURRENCE} /> };

export const Weekly: Story = {
  render: () => (
    <Picker initial={{ frequency: 'weekly', interval: 2, weekdays: [1, 3, 5], monthDay: 1 }} />
  ),
};

export const Monthly: Story = {
  render: () => (
    <Picker initial={{ frequency: 'monthly', interval: 1, weekdays: [1], monthDay: 31 }} />
  ),
};
