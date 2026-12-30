import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { BrowserRouter, Link, useNavigate } from 'react-router';

import { TypeToConfirm } from '../../src/components/type-to-confirm/type-to-confirm';
import { Button } from '../../src/components/ui/button';
import { UnsavedChangesDialog } from '../../src/components/unsaved-changes/unsaved-changes-dialog';
import { useUnsavedChanges } from '../../src/components/unsaved-changes/use-unsaved-changes';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-risky-actions',
  title: 'Components/Risky actions and undo/Risky actions',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const TypeToConfirmOpen: Story = {
  name: 'Type to confirm',
  render: () => (
    <TypeToConfirm
      open
      title="Delete the project Home Lab?"
      expected="Home Lab"
      onConfirm={() => {}}
      onOpenChange={() => {}}
    />
  ),
};

function Guarded({ withSave }: { withSave: boolean }) {
  const [dirty, setDirty] = useState(true);
  const [left, setLeft] = useState(false);
  const { guard, dialogProps } = useUnsavedChanges({
    dirty,
    onSave: withSave
      ? () => {
          setDirty(false);
        }
      : undefined,
  });
  return (
    <div className="grid gap-3 p-6">
      <p className="text-body-sm text-muted-foreground">
        {left ? 'Left the form.' : dirty ? 'The form has unsaved changes.' : 'Nothing to save.'}
      </p>
      <Button variant="outline" onClick={() => guard(() => setLeft(true))}>
        Back to the list
      </Button>
      <UnsavedChangesDialog {...dialogProps} />
    </div>
  );
}

export const UnsavedChanges: Story = {
  render: () => <Guarded withSave={false} />,
};

export const UnsavedChangesWithSave: Story = {
  render: () => <Guarded withSave />,
};

function GuardedPage() {
  const { dialogProps } = useUnsavedChanges({ dirty: true, navigate: useNavigate() });
  return (
    <div className="grid gap-3 p-6">
      <p className="text-body-sm text-muted-foreground">The form has unsaved changes.</p>
      <Link to="/other" className="text-body-sm underline">
        Another page
      </Link>
      <UnsavedChangesDialog {...dialogProps} />
    </div>
  );
}

/** With `navigate` the link and the Back button ask too; showcase/tests/unsaved-changes.pw.ts presses both. */
export const UnsavedChangesLinkAndBack: Story = {
  render: () => (
    <BrowserRouter>
      <GuardedPage />
    </BrowserRouter>
  ),
};
