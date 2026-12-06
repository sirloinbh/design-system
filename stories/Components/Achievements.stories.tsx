import type { Meta, StoryObj } from '@storybook/react-vite';

import { AchievementBadge } from '../../src/components/achievement/achievement-badge';
import { CompletedText } from '../../src/components/achievement/completed-text';
import { CompletionStamp } from '../../src/components/achievement/completion-stamp';
import { Streak } from '../../src/components/achievement/streak';
import { Checkbox } from '../../src/components/ui/checkbox';

// Streaks, badges and completion marks for goal levels and habits. They are still marks: no motion.
const meta = {
  id: 'components-achievements',
  title: 'Components/Completion and reward/Achievements',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Streaks: Story = {
  render: () => (
    <div className="grid max-w-sm gap-6">
      <Streak
        count={5}
        best={12}
        week={[true, true, true, false, true, true, true]}
        note="Log today to keep it"
      />
      <Streak count={1} />
      <Streak count={0} best={12} note="Start again today" />
    </div>
  ),
};

export const Badges: Story = {
  render: () => (
    <div className="grid max-w-sm gap-2">
      <AchievementBadge title="First week" description="Seven days in a row" earned date="Dec 5" />
      <AchievementBadge title="First month" description="Thirty days in a row" earned={false} />
    </div>
  ),
};

export const Stamps: Story = {
  render: () => (
    <div className="relative max-w-sm rounded-xl border border-border bg-card p-6">
      <p className="text-body font-semibold">Run 5 km</p>
      <p className="text-body-sm text-muted-foreground">Level 3 of 5</p>
      <CompletionStamp className="absolute top-4 right-4" date="Dec 5" />
    </div>
  ),
};

export const CompletedTasks: Story = {
  render: () => (
    <ul className="grid max-w-sm list-none gap-2 p-0">
      {[
        ['Buy oats', true],
        ['Book a check-up', false],
        ['Stretch 10 minutes', true],
      ].map(([name, done]) => (
        <li key={String(name)} className="flex items-center gap-2 text-body-sm">
          <Checkbox defaultChecked={Boolean(done)} aria-label={String(name)} />
          <CompletedText done={Boolean(done)}>{name}</CompletedText>
        </li>
      ))}
    </ul>
  ),
};
