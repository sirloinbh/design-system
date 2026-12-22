import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import {
  ActivityIndicator,
  DelayedSpinner,
  LoadFailed,
  LoadingRegion,
} from '../../src/components/load-state/load-state';
import { useOptimistic } from '../../src/components/load-state/use-optimistic';
import { Button } from '../../src/components/ui/button';
import { Switch } from '../../src/components/ui/switch';
import { trackActivity } from '../../src/lib/activity';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-loadstate',
  title: 'Components/Loading/LoadState',
  component: LoadingRegion,
  args: { label: 'Loading entries' },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LoadingRegion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Rows: Story = {};

export const Card: Story = { args: { shape: 'card' } };

export const Cards: Story = { args: { shape: 'cards', rows: 2 } };

export const Failed: Story = {
  render: () => (
    <LoadFailed message="Entries could not be loaded. Check your connection." onRetry={() => {}} />
  ),
};

export const Retrying: Story = {
  render: () => <LoadFailed message="Entries could not be loaded." onRetry={() => {}} pending />,
};

function RefreshDemo() {
  const [active, setActive] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <Button
        variant="outline"
        onClick={() => {
          setActive(true);
          setTimeout(() => setActive(false), 1500);
        }}
      >
        Refresh
      </Button>
      <DelayedSpinner active={active} label="Refreshing" />
    </div>
  );
}

function OptimisticDemo() {
  const done = useOptimistic(false);
  const [message, setMessage] = useState('');
  const change = async (next: boolean) => {
    setMessage('');
    const ok = await done.run(
      next,
      () => new Promise((_, reject) => setTimeout(() => reject(new Error('offline')), 800)),
    );
    if (!ok) setMessage('Could not save. The change was undone.');
  };
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3 text-body">
        <Switch
          id="optimistic-done"
          checked={done.value}
          onCheckedChange={(next) => {
            void change(next);
          }}
        />
        <label htmlFor="optimistic-done">Mark as done</label>
      </div>
      <p role="status" className="text-body-sm text-muted-foreground">
        {message}
      </p>
    </div>
  );
}

// Waiting: nothing shows for the first 300 ms, then the spinner holds for at least 500 ms. The space is reserved from the start.
export const DelayedSpinnerDemo: Story = {
  name: 'Delayed spinner',
  render: () => <RefreshDemo />,
};

// Optimistic update: the switch moves at once. The save fails, so the switch goes back and says so.
export const OptimisticSwitch: Story = {
  name: 'Optimistic update',
  render: () => <OptimisticDemo />,
};

function ActivityDemo() {
  return (
    <div className="flex items-center gap-3">
      <Button
        variant="outline"
        onClick={() => {
          void trackActivity(new Promise((resolve) => setTimeout(resolve, 1500)));
        }}
      >
        Load entries
      </Button>
      <ActivityIndicator />
    </div>
  );
}

// The app-wide indicator: any request through lib/api, or work passed to trackActivity, shows it. AppShell puts it in the top bar.
export const ActivityIndicatorDemo: Story = {
  name: 'Activity indicator',
  render: () => <ActivityDemo />,
};
