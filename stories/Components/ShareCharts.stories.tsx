import type { Meta, StoryObj } from '@storybook/react-vite';

import { DonutChart, WaffleChart } from '../../src/components/chart/share-chart';

const spending = [
  { label: 'Rent', value: 500000 },
  { label: 'Food', value: 420000 },
  { label: 'Transport', value: 130000 },
  { label: 'Fun', value: 80000 },
  { label: 'Phone', value: 55000 },
  { label: 'Gifts', value: 40000 },
];

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-share-charts',
  title: 'Components/Data visualization/Share charts',
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Donut: Story = {
  render: () => <DonutChart title="Spending by category" data={spending} />,
};

export const Waffle: Story = {
  render: () => <WaffleChart title="Spending by category" data={spending} />,
};

export const DonutTwoSlices: Story = {
  render: () => (
    <DonutChart
      title="Done and left"
      data={[
        { label: 'Done', value: 18 },
        { label: 'Left', value: 6 },
      ]}
    />
  ),
};
