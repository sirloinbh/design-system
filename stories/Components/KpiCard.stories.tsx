import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScaleIcon } from 'lucide-react';

import { KpiCard } from '../../src/components/kpi-card/kpi-card';
import { Sparkline } from '../../src/components/kpi-card/sparkline';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-kpicard',
  title: 'Components/Data visualization/KpiCard',
  component: KpiCard,
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof KpiCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Weight',
    value: '72.4',
    unit: 'kg',
    icon: <ScaleIcon className="size-4" aria-hidden />,
    change: { text: '0.6 kg vs last week', direction: 'down', tone: 'good' },
    trend: [73.2, 73, 72.9, 72.7, 72.8, 72.5, 72.4],
    trendLabel: 'Last 7 days',
    foot: 'Goal 70 kg',
  },
};

export const Worse: Story = {
  args: {
    label: 'Spending',
    value: '1,240',
    unit: 'USD',
    change: { text: '8% vs last month', direction: 'up', tone: 'bad' },
    trend: [900, 950, 1000, 1100, 1050, 1200, 1240],
    trendLabel: 'Last 7 weeks',
  },
};

export const NoLine: Story = {
  args: { label: 'Entries', value: '12', change: { text: 'same as last week', direction: 'flat' } },
};

export const SparklineOnly: Story = {
  args: { label: 'Trend', value: '' },
  render: () => (
    <div className="w-40">
      <Sparkline values={[3, 5, 4, 7, 6, 9]} label="Rising" />
    </div>
  ),
};
