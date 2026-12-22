import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  ErrorState,
  NotFoundPage,
  OfflineState,
  PermissionDenied,
  RequestErrorScreen,
  ServerError,
  SessionExpired,
} from '../../src/components/error-screens/error-screens';
import { RequestError } from '../../src/lib/api';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-errorscreens',
  title: 'Components/Empty and error/ErrorScreens',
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

export const SessionExpiredStory: Story = {
  name: 'SessionExpired',
  render: () => <SessionExpired onSignIn={() => {}} />,
};

export const ServerErrorStory: Story = {
  name: 'ServerError',
  render: () => <ServerError onRetry={() => {}} />,
};

// The screen is picked from the error: a 503 answer is the server screen.
export const RequestErrorScreenStory: Story = {
  name: 'RequestErrorScreen',
  render: () => (
    <RequestErrorScreen error={new RequestError('Service unavailable', 503)} onRetry={() => {}} />
  ),
};
