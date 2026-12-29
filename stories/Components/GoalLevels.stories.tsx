import type { Meta, StoryObj } from '@storybook/react-vite';

import { LevelCard } from '../../src/components/goal-level/level-card';
import { LevelLadder, type LevelRow } from '../../src/components/goal-level/level-ladder';
import { LevelResultEntry } from '../../src/components/goal-level/level-result-entry';
import { RevisionHistory } from '../../src/components/goal-level/revision-history';
import { SubGoalList } from '../../src/components/goal-level/sub-goal-list';

// Made-up numbers only: a goal from 100 to 200 kg on a log curve, rounded to 5 kg.
const targets = [100, 130, 145, 155, 165, 170, 180, 185, 190, 195, 195, 200];
const rows: LevelRow[] = targets.map((t, level) => ({
  level,
  start: level === 0 ? '2026-11-29' : `${2026 + level}-01-01`,
  end: `${2027 + level}-01-01`,
  target: `${t} kg`,
  ...(level === 0 ? { actual: '100 kg', status: 'met' as const } : {}),
  ...(level === 1 ? { actual: '150 kg', status: 'over' as const } : {}),
  ...(level === 2 ? { actual: '138 kg', status: 'partial' as const } : {}),
}));

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-goallevels',
  title: 'Components/Completion and reward/GoalLevels',
  component: LevelLadder,
  args: { label: 'Strength', rows, currentLevel: 2 },
} satisfies Meta<typeof LevelLadder>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ladder: Story = {};

export const CurrentLevel: Story = {
  render: () => (
    <LevelCard
      goal="Strength"
      level={2}
      start="2028-01-01"
      end="2029-01-01"
      target="145 kg"
      actual="138 kg"
      rate={0.85}
      status="partial"
      today="2028-09-15"
      links={[
        { label: 'Body fat Lv2', href: 'https://health.example.com/level#lv2', kind: 'related' },
        {
          label: 'Sleep routine Lv2',
          href: 'https://routine.example.com/level#lv2',
          kind: 'prerequisite',
        },
      ]}
    />
  ),
};

export const MissedLate: Story = {
  render: () => (
    <LevelCard
      goal="Strength"
      level={3}
      start="2029-01-01"
      end="2030-01-01"
      target="155 kg"
      actual="140 kg"
      rate={0.4}
      status="missed"
      late
      today="2030-02-01"
    />
  ),
};

export const ResultEntry: Story = {
  render: () => (
    <LevelResultEntry
      metric="Total"
      level={2}
      unit="kg"
      step={5}
      today="2028-09-15"
      previewStatus={(v) =>
        v >= 159.5 ? 'over' : v >= 145 ? 'met' : v >= 134 ? 'partial' : 'missed'
      }
      onSubmit={() => {}}
    />
  ),
};

export const PlanChanges: Story = {
  render: () => (
    <RevisionHistory
      onReplan={() => {}}
      revisions={[
        {
          id: 2,
          date: '2028-04-01',
          version: 3,
          level: null,
          field: 'Final value',
          from: '200 kg',
          to: '210 kg',
          reason: 'Ahead of plan after Lv1',
        },
        {
          id: 1,
          date: '2028-01-05',
          version: 2,
          level: 3,
          field: 'Target',
          from: '155 kg',
          to: '160 kg',
          reason: 'Re-plan from the Lv1 result',
        },
      ]}
    />
  ),
};

export const NoPlanChanges: Story = {
  render: () => <RevisionHistory revisions={[]} onReplan={() => {}} />,
};

export const SubGoals: Story = {
  render: () => (
    <SubGoalList
      onToggle={() => {}}
      groups={[
        {
          key: 'plan1',
          title: 'Plan 1 · Jan 1 to Mar 24',
          goals: [
            { id: 'a', title: 'Train 3 times a week', done: true },
            {
              id: 'b',
              title: 'Total 135 kg',
              done: false,
              target: '135 kg',
              actual: '132 kg',
              status: 'partial',
            },
          ],
        },
        { key: 'review1', title: 'Review week 1 · Mar 25 to Mar 31', goals: [] },
      ]}
    />
  ),
};

export const ResultEntryLevels: Story = {
  name: 'Result entry with a level choice',
  parameters: {
    docs: {
      description: { story: 'The level follows the measured day until it is chosen by hand.' },
    },
  },
  render: () => (
    <LevelResultEntry
      metric="Total"
      level={2}
      levels={rows.slice(0, 3)}
      unit="kg"
      step={5}
      today="2028-01-01"
      onSubmit={() => {}}
    />
  ),
};

export const SubGoalActions: Story = {
  name: 'Sub-goals with row actions',
  render: () => (
    <SubGoalList
      onToggle={() => {}}
      onEdit={() => {}}
      onDelete={() => {}}
      groups={[
        {
          key: 'plan1',
          title: 'Plan 1 · Jan 1 to Mar 24',
          goals: [
            { id: 'a', title: 'Train 3 times a week, also on travel days', done: true },
            {
              id: 'b',
              title: 'Total 135 kg',
              done: false,
              target: '135 kg',
              actual: '132 kg',
              status: 'partial',
            },
          ],
        },
      ]}
    />
  ),
};
