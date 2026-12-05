import type { Meta, StoryObj } from '@storybook/react-vite';

import { DashboardLayout, DashboardSection } from '../../src/components/dashboard/dashboard-layout';
import { BentoGrid, BentoItem, ResponsiveGrid } from '../../src/components/dashboard/grids';
import { KpiCard } from '../../src/components/kpi-card/kpi-card';
import { Card, CardContent, CardHeader, CardTitle } from '../../src/components/ui/card';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-dashboard',
  title: 'Components/Layout/Dashboard',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const cards = [
  {
    label: 'Weight',
    value: '72.4',
    unit: 'kg',
    change: { text: '0.6 kg vs last week', direction: 'down' as const, tone: 'good' as const },
    trend: [73.2, 73, 72.9, 72.7, 72.5, 72.4],
  },
  {
    label: 'Workouts',
    value: '4',
    unit: 'this week',
    change: { text: '1 more than last week', direction: 'up' as const, tone: 'good' as const },
    trend: [2, 3, 3, 2, 3, 4],
  },
  {
    label: 'Sleep',
    value: '6.8',
    unit: 'h',
    change: { text: 'same as last week', direction: 'flat' as const },
    trend: [7, 6.5, 7, 6.8, 6.9, 6.8],
  },
  {
    label: 'Spending',
    value: '1,240',
    unit: 'USD',
    change: { text: '8% vs last month', direction: 'up' as const, tone: 'bad' as const },
    trend: [900, 950, 1000, 1100, 1200, 1240],
  },
];

export const Responsive: Story = {
  name: 'ResponsiveGrid',
  render: () => (
    <ResponsiveGrid columns={4}>
      {cards.map((card) => (
        <KpiCard key={card.label} {...card} trendLabel="Last 6 weeks" />
      ))}
    </ResponsiveGrid>
  ),
};

export const Bento: Story = {
  name: 'BentoGrid',
  parameters: {
    docs: {
      description: {
        story: 'One large card for the most important view; the markup order is the reading order.',
      },
    },
  },
  render: () => (
    <BentoGrid>
      <BentoItem span="large">
        <Card>
          <CardHeader>
            <CardTitle>This month</CardTitle>
          </CardHeader>
          <CardContent className="text-body-sm text-muted-foreground">
            The headline view takes 2 columns and 2 rows.
          </CardContent>
        </Card>
      </BentoItem>
      {cards.map((card) => (
        <BentoItem key={card.label}>
          <KpiCard {...card} trendLabel="Last 6 weeks" />
        </BentoItem>
      ))}
    </BentoGrid>
  ),
};

export const Layout: Story = {
  name: 'DashboardLayout',
  render: () => (
    <DashboardLayout>
      <DashboardSection title="This week" description="Compared with last week">
        <ResponsiveGrid columns={4}>
          {cards.slice(0, 3).map((card) => (
            <KpiCard key={card.label} {...card} trendLabel="Last 6 weeks" />
          ))}
        </ResponsiveGrid>
      </DashboardSection>
      <DashboardSection title="Details">
        <Card>
          <CardContent className="text-body-sm text-muted-foreground">
            Lists and charts go here.
          </CardContent>
        </Card>
      </DashboardSection>
    </DashboardLayout>
  ),
};
