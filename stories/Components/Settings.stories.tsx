import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { NotificationSettings } from '../../src/components/settings/notification-settings';
import { SettingsGroup, SettingsRow } from '../../src/components/settings/settings-list';
import { ThemeSwitcher } from '../../src/components/settings/theme-switcher';
import { Switch } from '../../src/components/ui/switch';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-settings',
  title: 'Components/Settings and permissions/Settings',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const SettingsList: Story = {
  name: 'SettingsList',
  render: function Render() {
    const [compact, setCompact] = useState(false);
    return (
      <div className="mx-auto flex max-w-xl flex-col gap-6">
        <SettingsGroup title="Display" description="How the app looks on this device">
          <SettingsRow label="Theme" description="Follows the system by default">
            <ThemeSwitcher />
          </SettingsRow>
          <SettingsRow label="Compact lists" controlId="compact" description="Show more rows">
            <Switch id="compact" checked={compact} onCheckedChange={setCompact} />
          </SettingsRow>
        </SettingsGroup>
        <SettingsGroup title="Account">
          <SettingsRow label="Signed in as">owner</SettingsRow>
        </SettingsGroup>
      </div>
    );
  },
};

export const Notifications: Story = {
  name: 'NotificationSettings',
  render: function Render() {
    const [enabled, setEnabled] = useState<Record<string, boolean>>({ briefing: true });
    const categories = [
      { id: 'briefing', label: 'Morning briefing', description: 'Every day at 07:30' },
      { id: 'jobs', label: 'Job matches', description: 'Only high matches' },
      { id: 'security', label: 'Critical findings' },
    ].map((category) => ({ ...category, enabled: enabled[category.id] ?? false }));
    return (
      <div className="mx-auto flex max-w-xl flex-col gap-6">
        <NotificationSettings
          categories={categories}
          permission="granted"
          onChange={(id, on) => setEnabled((current) => ({ ...current, [id]: on }))}
        />
        <NotificationSettings categories={categories} permission="denied" onChange={() => {}} />
      </div>
    );
  },
};
