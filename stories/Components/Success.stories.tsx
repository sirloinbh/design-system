import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';

import { Confetti } from '../../src/components/success/confetti';
import { SuccessCheckmark } from '../../src/components/success/success-checkmark';
import { SuccessScreen } from '../../src/components/success/success-screen';
import { Button } from '../../src/components/ui/button';

// The checkmark draws in, confetti bursts once, and both stay still under reduced motion. The showcase screenshots disable
// animations, so they capture the settled state (the checkmark complete, no confetti pieces left).
const meta = {
  id: 'components-success',
  title: 'Components/Completion and reward/Success',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Checkmark: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <SuccessCheckmark />
      <SuccessCheckmark size={32} label="Goal saved" />
    </div>
  ),
};

export const Screen: Story = {
  render: () => (
    <div className="max-w-md">
      <SuccessScreen
        title="Workout saved"
        description="Bench press, 3 sets."
        action={<Button variant="outline">Add another</Button>}
      />
    </div>
  ),
};

export const LevelUp: Story = {
  render: function Render() {
    const [run, setRun] = React.useState(0);
    return (
      <div className="grid max-w-md gap-3">
        <SuccessScreen
          key={run}
          celebrate
          title="Level 3 reached"
          description="Three weeks in a row."
        />
        <Button type="button" variant="outline" onClick={() => setRun(run + 1)}>
          Play again
        </Button>
      </div>
    );
  },
};

export const ConfettiOverCard: Story = {
  render: function Render() {
    const [active, setActive] = React.useState(false);
    return (
      <div className="grid max-w-md gap-3">
        <div className="relative flex h-48 items-center justify-center rounded-md border border-border bg-card text-body-sm">
          Parent with position: relative
          <Confetti active={active} onDone={() => setActive(false)} />
        </div>
        <Button type="button" variant="outline" onClick={() => setActive(true)}>
          Burst
        </Button>
      </div>
    );
  },
};
