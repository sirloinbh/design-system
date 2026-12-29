import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  CalendarDaysIcon,
  CalendarIcon,
  DumbbellIcon,
  GaugeIcon,
  HomeIcon,
  SettingsIcon,
} from 'lucide-react';
import { MemoryRouter } from 'react-router';

import { AccountMenu } from '../../src/components/account-menu/account-menu';
import { AppShell } from '../../src/components/layout/app-shell';
import { AppSwitcher } from '../../src/components/layout/app-switcher';
import { ThemeToggle } from '../../src/components/layout/theme-toggle';
import type { SearchResult } from '../../src/components/search/search-match';
import { IconButton } from '../../src/components/ui/icon-button';
import { PageHeader } from '../../src/components/ui/page-header';
import { AssistantIcon } from '../../src/lib/icons';

const meta = {
  title: 'Layout/AppShell',
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/']}>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// The shared menu order (layout guideline): day log, Week, 12 weeks, the app's other pages, Dashboard, Settings.
const NAV = [
  { to: '/', label: 'Day log', icon: HomeIcon },
  { to: '/week', label: 'Week', icon: CalendarIcon },
  { to: '/12-weeks', label: '12 weeks', icon: CalendarDaysIcon },
  { to: '/exercises', label: 'Exercises', icon: DumbbellIcon },
  { to: '/dashboard', label: 'Dashboard', icon: GaugeIcon },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
];

export const Default: Story = {
  render: () => (
    <AppShell
      appName="Workout memo"
      nav={NAV}
      actions={
        <>
          <AppSwitcher />
          <ThemeToggle />
        </>
      }
      footer={<p className="px-4 py-2 text-caption text-muted-foreground">Version 1.0</p>}
    >
      <main id="main" className="px-(--page-x) py-6">
        <PageHeader
          title="Day log"
          description="The start page. Menu order: day log, Week, 12 weeks, other pages, Dashboard, Settings."
        />
      </main>
    </AppShell>
  ),
};

export const Controls: Story = {
  name: 'ThemeToggle and AppSwitcher',
  parameters: { layout: 'centered' },
  render: () => (
    <div className="flex items-center gap-2">
      <AppSwitcher />
      <ThemeToggle />
    </div>
  ),
};

const SEARCH_CONTENT: SearchResult[] = [
  { title: 'Bench press, 5 x 5', href: '/', kind: 'content', snippet: 'Day log, Nov 24' },
  { title: 'Bench press record', href: '/exercises', kind: 'content', snippet: 'Exercises' },
];

export const Search: Story = {
  name: 'Search',
  parameters: {
    docs: {
      description: {
        story:
          'Press the Search button, Ctrl+K or "/". Menus are always searched; "Backup" is a page outside the menu and "bench" returns content from a mock searchContent.',
      },
    },
  },
  render: () => (
    <AppShell
      appName="Workout memo"
      nav={NAV}
      pages={[{ title: 'Backup', path: '/settings/backup', keywords: ['export', 'download'] }]}
      searchContent={(query, signal) =>
        new Promise<SearchResult[]>((resolve, reject) => {
          const timer = setTimeout(
            () =>
              resolve(
                SEARCH_CONTENT.filter((r) => r.title.toLowerCase().includes(query.toLowerCase())),
              ),
            400,
          );
          signal.addEventListener('abort', () => {
            clearTimeout(timer);
            reject(new DOMException('Aborted', 'AbortError'));
          });
        })
      }
    >
      <main id="main" className="px-(--page-x) py-6">
        <PageHeader title="Day log" description="Try the search from the top bar." />
      </main>
    </AppShell>
  ),
};

export const AdaptiveNavigation: Story = {
  name: 'Adaptive navigation',
  parameters: {
    docs: {
      description: {
        story:
          'navigation="adaptive": a bottom tab bar under 768px (6 pages, so it shows 4 and a More tab that opens the full menu), a navigation rail from 768px, and the sidebar from 1280px.',
      },
    },
  },
  render: () => (
    <AppShell
      appName="Workout memo"
      nav={NAV}
      navigation="adaptive"
      actions={
        <>
          <AppSwitcher />
          <ThemeToggle />
        </>
      }
    >
      <main id="main" className="px-(--page-x) py-6">
        <PageHeader
          title="Day log"
          description="Resize the window: the menu is a bottom bar, a rail or a sidebar."
        />
      </main>
    </AppShell>
  ),
};

// Every control an app can have in the bar (#389). The real AI button shows only on an app's own domain, so an icon button
// of the same size stands in for it. showcase/tests/top-bar.pw.ts checks that this bar fits a phone.
export const FullTopBar: StoryObj<{ navigation: 'sidebar' | 'adaptive' | 'bottom-tabs' }> = {
  name: 'Full top bar',
  args: { navigation: 'sidebar' },
  argTypes: {
    navigation: { control: 'select', options: ['sidebar', 'adaptive', 'bottom-tabs'] },
  },
  render: ({ navigation }) => (
    <AppShell
      appName="Workout memo"
      nav={NAV}
      navigation={navigation}
      actions={
        <>
          <AccountMenu
            name="Sam Lee"
            email="sam@example.test"
            accountHref="/account"
            onSignOut={() => {}}
          />
          <IconButton label="AI assistant" side="bottom">
            <AssistantIcon aria-hidden />
          </IconButton>
        </>
      }
    >
      <PageHeader
        title="Day log"
        description="Under 768px the app switcher and the theme are in the menu."
      />
    </AppShell>
  ),
};
