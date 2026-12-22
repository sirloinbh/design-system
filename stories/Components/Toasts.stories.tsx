import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef } from 'react';

import { BusyButton } from '../../src/components/busy-button/busy-button';
import {
  toastError,
  toastProgress,
  toastSaved,
  toastWithUndo,
} from '../../src/components/toasts/toasts';
import { useAction } from '../../src/components/toasts/use-action';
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

export const Failed: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A failure names what failed, shows the reason under it and offers "Try again".',
      },
    },
  },
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toastError(new Error('Cannot reach the server'), {
          title: 'Could not save the entry',
          onRetry: () => toastSaved('Entry saved'),
        })
      }
    >
      Save
    </Button>
  ),
};

function ActionDemo() {
  const { busy, run } = useAction();
  const attempt = useRef(0);
  const save = () =>
    new Promise<void>((resolve, reject) =>
      setTimeout(
        () =>
          ++attempt.current % 2 === 1 ? reject(new Error('Cannot reach the server')) : resolve(),
        1500,
      ),
    );
  return (
    <BusyButton
      busy={busy}
      busyLabel="Saving"
      onClick={() =>
        void run(save, {
          success: 'Entry saved',
          error: 'Could not save the entry',
          pending: 'Saving the entry',
        })
      }
    >
      Save
    </BusyButton>
  );
}

export const Action: Story = {
  name: 'Action with messages',
  parameters: {
    docs: {
      description: {
        story:
          'useAction: the first save fails with a retry, the retry works. A save that takes over a second shows "Saving the entry" first.',
      },
    },
  },
  render: () => <ActionDemo />,
};
