import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { CoachMark } from '../../src/components/onboarding/coach-mark';
import { SetupChecklist } from '../../src/components/onboarding/setup-checklist';
import { WelcomeScreen } from '../../src/components/onboarding/welcome-screen';
import { WhatsNew } from '../../src/components/onboarding/whats-new';
import { Button } from '../../src/components/ui/button';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-onboarding',
  title: 'Components/Onboarding/Onboarding',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Welcome: Story = {
  name: 'WelcomeScreen',
  render: () => (
    <WelcomeScreen
      title="Welcome to News Digest"
      description="Developer news, jobs, security alerts and economy topics in one place."
      highlights={[
        'A morning briefing',
        'Jobs that match your profile',
        'Critical security findings',
      ]}
      onStart={() => {}}
      onSkip={() => {}}
    />
  ),
};

export const Checklist: Story = {
  name: 'SetupChecklist',
  render: () => (
    <div className="mx-auto max-w-md">
      <SetupChecklist
        steps={[
          { id: 'sign-in', label: 'Sign in', done: true },
          {
            id: 'push',
            label: 'Turn on notifications',
            description: 'Get the briefing at 07:30',
            done: false,
            action: { label: 'Turn on', onClick: () => {} },
          },
          {
            id: 'profile',
            label: 'Add your career profile',
            done: false,
            action: { label: 'Open', onClick: () => {} },
          },
        ]}
      />
    </div>
  ),
};

export const Coach: Story = {
  name: 'CoachMark',
  render: function Render() {
    const [open, setOpen] = useState(true);
    return (
      <div className="flex min-h-64 justify-center pt-8">
        <CoachMark
          open={open}
          onOpenChange={setOpen}
          title="Search everything"
          description="Press / anywhere to search the feed."
          step={{ index: 1, total: 3 }}
          onNext={() => setOpen(false)}
        >
          <Button variant="outline">Search</Button>
        </CoachMark>
      </div>
    );
  },
};

export const Whats: Story = {
  name: 'WhatsNew',
  render: function Render() {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Show what&apos;s new
        </Button>
        <WhatsNew
          open={open}
          onOpenChange={setOpen}
          releases={[
            {
              version: '1.4.0',
              date: '2026-12-05',
              items: ['Settings pages', 'A command palette'],
            },
            { version: '1.3.0', items: ['More chart types'] },
          ]}
        />
      </>
    );
  },
};
