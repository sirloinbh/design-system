import type { Meta, StoryObj } from '@storybook/react-vite';

import { UpdatePrompt } from '../../src/components/update-prompt/update-prompt';

// `AppShell` mounts the prompt under the top bar and fills it from a build check; the story forces a new version.
const meta = {
  id: 'components-updateprompt',
  title: 'Components/Feedback/UpdatePrompt',
  component: UpdatePrompt,
  args: { version: 'index-2' },
} satisfies Meta<typeof UpdatePrompt>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {};
