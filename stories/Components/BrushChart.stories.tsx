import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { BrushChart, type BrushRange } from '../../src/components/chart/brush-chart';
import { List, ListItem, ListItemActions } from '../../src/components/list/list';

const days = [
  { label: 'Mon', value: 42000 },
  { label: 'Tue', value: 18000 },
  { label: 'Wed', value: 65000 },
  { label: 'Thu', value: 12000 },
  { label: 'Fri', value: 88000 },
  { label: 'Sat', value: 54000 },
  { label: 'Sun', value: 21000 },
];

const meta = {
  id: 'components-brush-chart',
  title: 'Components/Data visualization/Brush chart',
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

function Linked() {
  const [range, setRange] = useState<BrushRange | null>({ start: 1, end: 3 });
  const shown = range ? days.slice(range.start, range.end + 1) : days;
  return (
    <div className="flex w-[32rem] max-w-full flex-col gap-4">
      <BrushChart title="Spending per day" data={days} range={range} onRangeChange={setRange} />
      <List aria-label="Days in the picked period">
        {shown.map((day) => (
          <ListItem key={day.label}>
            {day.label}
            <ListItemActions>{day.value.toLocaleString('en-US')}</ListItemActions>
          </ListItem>
        ))}
      </List>
    </div>
  );
}

export const LinkedList: Story = { render: () => <Linked /> };

const month = Array.from({ length: 30 }, (_, i) => ({
  label: `11/${i + 1}`,
  value: 62 + ((i * 7) % 5),
}));

function ManyPoints() {
  const [range, setRange] = useState<BrushRange | null>(null);
  return (
    <div className="w-[min(32rem,calc(100vw-2rem))]">
      <BrushChart
        title="Weight in November"
        data={month}
        variant="line"
        showTotal={false}
        range={range}
        onRangeChange={setRange}
      />
    </div>
  );
}

// More points than fit: the chart scrolls sideways inside its own box and the page does not (#357).
export const Many: Story = { render: () => <ManyPoints /> };
