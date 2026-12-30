import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  AreaChart,
  BarChart,
  ChartBoundary,
  LineChart,
  StackedBarChart,
} from '../../src/components/chart/chart';

const week = [
  { label: 'Mon', value: 30 },
  { label: 'Tue', value: 45 },
  { label: 'Wed', value: 0 },
  { label: 'Thu', value: 60 },
  { label: 'Fri', value: 25 },
  { label: 'Sat', value: 90 },
  { label: 'Sun', value: 40 },
];

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-charts',
  title: 'Components/Data visualization/Charts',
  component: BarChart,
  args: { title: 'Minutes per day', valueLabel: 'Minutes', data: week },
  // The story canvas centres and shrink-wraps its content; a chart needs a width to draw in.
  decorators: [
    (Story, { parameters }) => (
      <div
        className={
          parameters.phoneWidth ? 'w-[min(36rem,calc(100vw-2rem))]' : 'w-[36rem] max-w-full'
        }
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BarChart>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Bars: Story = {};

// 31 and 84 daily points (#357). `phoneWidth` lets the chart get as narrow as on a phone.
const daily = (count: number) =>
  Array.from({ length: count }, (_, i) => ({ label: `D${i + 1}`, value: 30 + ((i * 37) % 60) }));

export const Month: Story = {
  args: { title: 'Minutes per day, 31 days', data: daily(31) },
  parameters: { phoneWidth: true },
};

export const TwelveWeeksDaily: Story = {
  args: { title: 'Minutes per day, 84 days', data: daily(84) },
  parameters: { phoneWidth: true },
};

export const Line: Story = { render: (args) => <LineChart {...args} title="Weight (kg)" /> };

const money = [
  {
    name: 'Income',
    data: [
      { label: 'Jan', value: 3200 },
      { label: 'Feb', value: 3400 },
      { label: 'Mar', value: 3100 },
      { label: 'Apr', value: 3600 },
    ],
  },
  {
    name: 'Expense',
    data: [
      { label: 'Jan', value: 2100 },
      { label: 'Feb', value: 2500 },
      { label: 'Mar', value: 2300 },
      { label: 'Apr', value: 2200 },
    ],
  },
];

export const GroupedBars: Story = {
  args: { title: 'Income and expense', data: undefined, series: money },
};

export const Stacked: Story = {
  render: () => <StackedBarChart title="Spending by month" series={money} />,
};

export const StackedMonth: Story = {
  render: () => (
    <StackedBarChart
      title="Finished per day, 30 days"
      series={[
        { name: 'Chapters', data: daily(30) },
        { name: 'Sections', data: daily(30) },
      ]}
    />
  ),
  parameters: { phoneWidth: true },
};

export const Area: Story = {
  render: (args) => <AreaChart {...args} title="Net worth" />,
};

export const FixedAxisWithGaps: Story = {
  render: () => (
    <LineChart
      title="Routine completion"
      min={0}
      max={100}
      format={(v) => `${v}%`}
      data={[
        { label: 'W1', value: 60 },
        { label: 'W2', value: 80 },
        { label: 'W3', value: null },
        { label: 'W4', value: 70 },
        { label: 'W5', value: 90 },
      ]}
    />
  ),
};

export const RangeBandAndStatus: Story = {
  render: () => (
    <LineChart
      title="Hemoglobin (g/dL)"
      min={10}
      max={18}
      band={{ from: 12, to: 16, label: 'Reference range' }}
      showTable
      data={[
        { label: 'Jan', value: 13.5 },
        { label: 'Apr', value: 11.2, status: 'destructive', note: 'Below range' },
        { label: 'Jul', value: 14.8 },
        { label: 'Oct', value: 16.9, status: 'warning', note: 'Above range' },
      ]}
    />
  ),
};

export const Empty: Story = { args: { data: [] } };

function Broken(): never {
  throw new Error('The chart module failed to load');
}

export const Failed: Story = {
  render: (args) => (
    <ChartBoundary title={args.title} data={args.data} valueLabel={args.valueLabel}>
      <Broken />
    </ChartBoundary>
  ),
};
