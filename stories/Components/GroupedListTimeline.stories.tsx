import type { Meta, StoryObj } from '@storybook/react-vite';

import { GroupedList, GroupedListGroup } from '../../src/components/list/grouped-list';
import { ListItem, ListItemActions } from '../../src/components/list/list';
import { Timeline, TimelineItem } from '../../src/components/list/timeline';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-grouped-list-and-timeline',
  title: 'Components/Lists and tables/Grouped list and timeline',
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

export const Grouped: Story = {
  render: () => (
    <GroupedList>
      <GroupedListGroup label="Today" count={2}>
        <ListItem>
          Squat
          <ListItemActions>5 × 80 kg</ListItemActions>
        </ListItem>
        <ListItem>
          Bench press
          <ListItemActions>5 × 60 kg</ListItemActions>
        </ListItem>
      </GroupedListGroup>
      <GroupedListGroup label="Yesterday" count={1}>
        <ListItem>
          Run
          <ListItemActions>5 km</ListItemActions>
        </ListItem>
      </GroupedListGroup>
    </GroupedList>
  ),
};

export const History: Story = {
  render: () => (
    <Timeline aria-label="Deploy history">
      <TimelineItem
        title="Deployed v1.4.0"
        time="Nov 12, 18:30"
        dateTime="2026-11-12T18:30"
        tone="success"
        status="Succeeded"
      >
        Health check passed.
      </TimelineItem>
      <TimelineItem
        title="Deployed v1.3.9"
        time="Nov 10, 09:05"
        dateTime="2026-11-10T09:05"
        tone="destructive"
        status="Failed"
      >
        Rolled back after the health check failed.
      </TimelineItem>
      <TimelineItem title="Opened" time="Nov 1, 12:00" dateTime="2026-11-01T12:00" />
    </Timeline>
  ),
};
