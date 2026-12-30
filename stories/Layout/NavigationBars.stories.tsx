import type { Meta, StoryObj } from '@storybook/react-vite';
import { CalendarIcon, DumbbellIcon, GaugeIcon, HomeIcon, SettingsIcon } from 'lucide-react';
import { MemoryRouter } from 'react-router';

import { BottomTabBar } from '../../src/components/layout/bottom-tab-bar';
import type { NavItem } from '../../src/components/layout/nav-item';
import { NavigationRail } from '../../src/components/layout/navigation-rail';
import { SafeArea } from '../../src/components/layout/safe-area';
import { MoreIcon } from '../../src/lib/icons';

const meta = {
  title: 'Layout/NavigationBars',
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/week']}>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const FOUR: NavItem[] = [
  { to: '/', label: 'Day log', icon: HomeIcon },
  { to: '/week', label: 'Week', icon: CalendarIcon },
  { to: '/exercises', label: 'Exercises', icon: DumbbellIcon },
  { to: '/dashboard', label: 'Dashboard', icon: GaugeIcon },
];
const SIX: NavItem[] = [
  ...FOUR,
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
  { to: '/backup', label: 'Backup' },
];

export const BottomBar: Story = {
  name: 'Bottom tab bar',
  parameters: {
    docs: {
      description: {
        story:
          '3 to 5 top-level places for a phone. The current page is marked and announced with aria-current. Each tab is at least 56px tall.',
      },
    },
  },
  render: () => (
    <div className="max-w-sm overflow-hidden rounded-md border">
      <BottomTabBar label="Main menu" items={FOUR} />
    </div>
  ),
};

export const BottomBarWithMore: Story = {
  name: 'Bottom tab bar with More',
  parameters: {
    docs: {
      description: {
        story:
          'With more than 5 places the bar shows 4 and a More tab; the app decides what More opens.',
      },
    },
  },
  render: () => (
    <div className="max-w-sm overflow-hidden rounded-md border">
      <BottomTabBar
        label="Main menu"
        items={SIX}
        more={{ onClick: () => undefined, icon: MoreIcon }}
      />
    </div>
  ),
};

export const BottomBarWithCount: Story = {
  name: 'Bottom tab bar with a count and an open More',
  parameters: {
    docs: {
      description: {
        story:
          'A count is part of the spoken name ("Day log, 3 due"). `more.always` shows More with few places, and `more.active` marks it while its menu is open.',
      },
    },
  },
  render: () => (
    <div className="max-w-sm overflow-hidden rounded-md border">
      <BottomTabBar
        label="Main menu"
        items={FOUR.map((item) =>
          item.to === '/' ? { ...item, count: 3, countLabel: 'due' } : item,
        )}
        more={{ onClick: () => undefined, icon: MoreIcon, always: true, active: true }}
      />
    </div>
  ),
};

export const Rail: Story = {
  name: 'Navigation rail',
  parameters: {
    docs: {
      description: {
        story: 'For tablets, 768px up to 1280px: icons with short labels in a narrow column.',
      },
    },
  },
  render: () => (
    <div className="inline-block overflow-hidden rounded-md border">
      <NavigationRail label="Main menu" items={FOUR} />
    </div>
  ),
};

export const SafeAreaStory: Story = {
  name: 'Safe area',
  parameters: {
    docs: {
      description: {
        story:
          'SafeArea pads the edges you name by the device inset (notch, home indicator). It needs viewport-fit=cover; in this preview the insets are 0.',
      },
    },
  },
  render: () => (
    <SafeArea
      edges={['top', 'bottom']}
      className="max-w-sm rounded-md border bg-card p-4 text-body-sm"
    >
      A bar against the screen edge keeps its content clear of the notch and the home indicator.
    </SafeArea>
  ),
};
