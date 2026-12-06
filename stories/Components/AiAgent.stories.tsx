import type { Meta, StoryObj } from '@storybook/react-vite';

import { AgentSteps } from '../../src/components/ai-agent/agent-steps';
import { ToolApproval } from '../../src/components/ai-agent/tool-approval';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-aiagent',
  title: 'Components/AI/AiAgent',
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

export const Approval: Story = {
  render: () => (
    <ToolApproval
      app="Money ledger"
      tool="add_entry"
      summary="Add a 12 USD food entry for today."
      changes={[
        { label: 'Amount', value: '12 USD' },
        { label: 'Category', value: 'Food' },
        { label: 'Date', value: '2026-12-05' },
      ]}
      autoFocus={false}
    />
  ),
};

export const ApprovalDestructive: Story = {
  render: () => (
    <ToolApproval
      app="Money ledger"
      tool="delete_entry"
      summary="Delete one entry. This cannot be undone."
      changes={[{ label: 'Entry', value: 'Lunch, 12 USD' }]}
      approveLabel="Delete"
      destructive
      autoFocus={false}
    />
  ),
};

export const Answered: Story = {
  render: () => (
    <div className="grid gap-3">
      <ToolApproval tool="add_entry" summary="Add a 12 USD food entry." status="approved" />
      <ToolApproval tool="delete_entry" summary="Delete one entry." status="refused" />
    </div>
  ),
};

// The running spinner is static in the baselines (the showcase tests turn animation off).
export const Steps: Story = {
  render: () => (
    <AgentSteps
      steps={[
        { id: 1, label: 'Read this week entries', status: 'done', detail: '12 entries' },
        { id: 2, label: 'Add a food entry', status: 'running' },
        { id: 3, label: 'Update the budget', status: 'pending' },
        { id: 4, label: 'Delete old drafts', status: 'refused', detail: 'You refused this step' },
        { id: 5, label: 'Send a summary', status: 'failed', detail: 'The service did not answer' },
      ]}
    />
  ),
};
