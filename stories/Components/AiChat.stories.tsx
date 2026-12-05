import type { Meta, StoryObj } from '@storybook/react-vite';

import { ChatInterface } from '../../src/components/ai-chat/chat-interface';
import { PromptInput } from '../../src/components/ai-chat/prompt-input';
import { StreamingText } from '../../src/components/ai-chat/streaming-text';
import { ThinkingIndicator } from '../../src/components/ai-chat/thinking-indicator';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-aichat',
  title: 'Components/AI/AiChat',
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const messages = [
  { id: 1, role: 'user' as const, text: 'How much did I spend on food this week?' },
  {
    id: 2,
    role: 'assistant' as const,
    text: 'You spent 84 USD on food this week, 12 USD less than last week.',
  },
];

export const Conversation: Story = {
  render: () => (
    <div className="grid gap-3">
      <ChatInterface messages={messages} className="max-h-72 rounded-md border p-3" />
      <PromptInput onSubmit={() => {}} />
    </div>
  ),
};

// The thinking dots are static in the baselines (the showcase tests turn animation off).
export const Thinking: Story = {
  render: () => (
    <div className="grid gap-3">
      <ChatInterface
        messages={messages.slice(0, 1)}
        status="thinking"
        className="max-h-72 rounded-md border p-3"
      />
      <PromptInput onSubmit={() => {}} busy onStop={() => {}} value="" />
    </div>
  ),
};

export const Streaming: Story = {
  render: () => (
    <div className="grid gap-3">
      <ChatInterface
        messages={[
          messages[0],
          { id: 2, role: 'assistant', text: 'You spent 84 USD on food this' },
        ]}
        status="streaming"
        className="max-h-72 rounded-md border p-3"
      />
      <StreamingText text="A caret follows text that is still arriving" streaming />
      <ThinkingIndicator />
    </div>
  ),
};

export const Empty: Story = {
  render: () => (
    <ChatInterface
      messages={[]}
      empty={<p className="text-body-sm text-muted-foreground">Ask about the data in any app.</p>}
      className="min-h-24 rounded-md border p-3"
    />
  ),
};
