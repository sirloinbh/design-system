import type { Meta, StoryObj } from '@storybook/react-vite';

import { toastProgress, toastSaved, toastWithUndo } from '../../src/components/toasts/toasts';
import { Button } from '../../src/components/ui/button';
import { Toaster } from '../../src/components/ui/sonner';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-toasts',
  title: 'Components/Feedback/Toasts',
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Saved: Story = {
  render: () => <Button onClick={() => toastSaved('Entry saved')}>Save</Button>,
};

export const Undo: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A delete shows "Undo" for 6 seconds; the change becomes permanent when it expires.',
      },
    },
  },
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toastWithUndo({ message: 'Entry deleted', onUndo: () => toastSaved('Restored') })
      }
    >
      Delete
    </Button>
  ),
};

export const Progress: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A long job keeps one toast with the percentage until it finishes or fails.',
      },
    },
  },
  render: () => (
    <Button
      variant="outline"
      onClick={() => {
        const job = toastProgress('Exporting entries');
        let percent = 0;
        const timer = setInterval(() => {
          percent += 20;
          job.update(percent);
          if (percent >= 100) {
            clearInterval(timer);
            job.done('Export ready');
          }
        }, 600);
      }}
    >
      Export
    </Button>
  ),
};
