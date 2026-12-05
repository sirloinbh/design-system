import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { DateRangeField } from '../../src/components/ui/date-range-field';
import { MonthField } from '../../src/components/ui/month-field';
import { QuickDateChips } from '../../src/components/ui/quick-date-chips';

// A fixed "today" keeps the screenshots the same every day.
const today = '2026-12-04';

function RangeDemo({
  initial,
  presets,
}: {
  initial: { from: string; to: string };
  presets?: boolean;
}) {
  const [value, setValue] = useState(initial);
  return (
    <DateRangeField
      label="Period"
      value={value}
      onValueChange={setValue}
      today={today}
      presets={presets}
    />
  );
}

function ChipsDemo() {
  const [value, setValue] = useState({ from: '2026-12-04', to: '2026-12-04' });
  return <QuickDateChips today={today} value={value} onPick={setValue} />;
}

function MonthDemo() {
  const [value, setValue] = useState('2026-11');
  return (
    <MonthField label="Month" value={value} onValueChange={setValue} today={today} max="2026-12" />
  );
}

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-date-range-and-month',
  title: 'Components/Special input/Date range and month',
  decorators: [
    (Story) => (
      <div className="w-[32rem] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Range: Story = {
  render: () => <RangeDemo initial={{ from: '2026-11-01', to: '2026-11-30' }} presets />,
};

export const RangeInvalid: Story = {
  render: () => <RangeDemo initial={{ from: '2026-11-20', to: '2026-11-05' }} />,
};

export const Chips: Story = { render: () => <ChipsDemo /> };

export const Month: Story = { render: () => <MonthDemo /> };
