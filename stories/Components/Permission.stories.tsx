import type { Meta, StoryObj } from '@storybook/react-vite';

import { PermissionPriming } from '../../src/components/permission/permission-priming';
import { PermissionRecovery } from '../../src/components/permission/permission-recovery';

const meta = {
  id: 'components-permission',
  title: 'Components/Settings and permissions/Permission',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Priming: Story = {
  name: 'PermissionPriming',
  render: () => (
    <div className="mx-auto max-w-md">
      <PermissionPriming
        reason="Get the morning briefing and critical findings as soon as they are ready."
        benefits={['The morning briefing at 07:30', 'Critical security findings']}
        onAllow={() => {}}
        onDismiss={() => {}}
      />
    </div>
  ),
};

export const Recovery: Story = {
  name: 'PermissionRecovery',
  render: () => (
    <div className="mx-auto max-w-md">
      <PermissionRecovery
        consequence="The morning briefing will not be pushed until notifications are allowed."
        onCheckAgain={() => {}}
        onDismiss={() => {}}
      />
    </div>
  ),
};
