import type { Meta, StoryObj } from '@storybook/react-vite';

import { BulletChart, Gauge } from '../../src/components/chart/goal-chart';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-goal-charts',
  title: 'Components/Data visualization/Goal charts',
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

export const Bullet: Story = {
  render: () => (
    <BulletChart
      label="Savings"
      value={800000}
      target={1000000}
      valueText="800,000 of 1,000,000 KRW"
      bands={[
        { upTo: 400000, label: 'Behind' },
        { upTo: 800000, label: 'On track' },
        { upTo: 1200000, label: 'Ahead' },
      ]}
    />
  ),
};

export const BulletOverBudget: Story = {
  render: () => (
    <BulletChart label="Food budget" value={420000} target={350000} tone="destructive" />
  ),
};

export const GaugeStory: Story = {
  name: 'Gauge',
  render: () => <Gauge label="Weekly goal" value={72} format={(n) => `${n}%`} target={80} />,
};

export const GaugeEmpty: Story = {
  render: () => <Gauge label="Weekly goal" value={0} format={(n) => `${n}%`} tone="warning" />,
};
