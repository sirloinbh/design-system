import type { Meta, StoryObj } from '@storybook/react-vite';

import { ContextPills } from '../../src/components/ai-assist/context-pills';
import { RegenerateResponse } from '../../src/components/ai-assist/regenerate-response';
import { ResponseFeedback } from '../../src/components/ai-assist/response-feedback';
import { SuggestedPrompts } from '../../src/components/ai-assist/suggested-prompts';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-aiassist',
  title: 'Components/AI/AiAssist',
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Prompts: Story = {
  render: () => (
    <SuggestedPrompts
      prompts={[
        'What did I spend today?',
        'Compare this week with last week',
        'Which budget is close to its limit?',
      ]}
      onSelect={() => {}}
    />
  ),
};

export const Context: Story = {
  render: () => (
    <ContextPills
      items={[
        { id: 1, label: 'Money ledger' },
        { id: 2, label: 'This month', onRemove: () => {} },
        { id: 3, label: 'Food', onRemove: () => {} },
      ]}
    />
  ),
};

export const Feedback: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <ResponseFeedback value="up" onChange={() => {}} />
      <ResponseFeedback onChange={() => {}} />
      <RegenerateResponse onRegenerate={() => {}} />
    </div>
  ),
};

// The spinning icon is static in the baselines (the showcase tests turn animation off).
export const Regenerating: Story = {
  render: () => <RegenerateResponse onRegenerate={() => {}} busy />,
};
