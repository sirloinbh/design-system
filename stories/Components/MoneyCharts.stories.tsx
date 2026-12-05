import type { Meta, StoryObj } from '@storybook/react-vite';

import { CandlestickChart, WaterfallChart } from '../../src/components/chart/money-chart';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-money-charts',
  title: 'Components/Data visualization/Money charts',
  decorators: [
    (Story) => (
      <div className="w-[36rem] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Waterfall: Story = {
  render: () => (
    <WaterfallChart
      title="Month cash flow"
      steps={[
        { label: 'Start', value: 1200000, total: true },
        { label: 'Salary', value: 3000000 },
        { label: 'Rent', value: -900000 },
        { label: 'Food', value: -650000 },
        { label: 'Other', value: -400000 },
        { label: 'End', value: 2250000, total: true },
      ]}
    />
  ),
};

export const Candlestick: Story = {
  render: () => (
    <CandlestickChart
      title="Daily price"
      data={[
        { label: 'Mon', open: 100, high: 110, low: 95, close: 108 },
        { label: 'Tue', open: 108, high: 112, low: 104, close: 105 },
        { label: 'Wed', open: 105, high: 106, low: 92, close: 94 },
        { label: 'Thu', open: 94, high: 101, low: 93, close: 100 },
        { label: 'Fri', open: 100, high: 115, low: 99, close: 114 },
      ]}
    />
  ),
};
