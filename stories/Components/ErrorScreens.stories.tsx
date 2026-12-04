import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  ErrorState,
  NotFoundPage,
  OfflineState,
  PermissionDenied,
} from '../../src/components/error-screens/error-screens';

const meta = {
  title: 'Components/ErrorScreens',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const ErrorStateStory: Story = {
  name: 'ErrorState',
  render: () => <ErrorState title="Entries could not be loaded" onRetry={() => {}} />,
};

export const OfflineStateStory: Story = {
  name: 'OfflineState',
  render: () => <OfflineState onRetry={() => {}} />,
};

export const NotFoundPageStory: Story = {
  name: 'NotFoundPage',
  render: () => <NotFoundPage homeHref="/" />,
};

export const PermissionDeniedStory: Story = {
  name: 'PermissionDenied',
  render: () => <PermissionDenied onBack={() => {}} />,
};
