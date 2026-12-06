import type { Meta, StoryObj } from '@storybook/react-vite';

import { FeedbackButton } from '../../src/components/feedback-button/feedback-button';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-feedbackbutton',
  title: 'Components/Feedback/FeedbackButton',
  component: FeedbackButton,
  args: { onSend: () => Promise.resolve() },
} satisfies Meta<typeof FeedbackButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
