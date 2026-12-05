import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { CommandPalette } from '../../src/components/command-palette/command-palette';
import { ShortcutsModal } from '../../src/components/command-palette/shortcuts-modal';
import { Button } from '../../src/components/ui/button';

const meta = {
  id: 'components-commandpalette',
  title: 'Components/Overlay/CommandPalette',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const commands = [
  { id: 'day', label: 'Go to day log', group: 'Go to', shortcut: 'G then D', onSelect: () => {} },
  { id: 'week', label: 'Go to week', group: 'Go to', shortcut: 'G then W', onSelect: () => {} },
  {
    id: 'backup',
    label: 'Download backup',
    keywords: ['export'],
    group: 'Actions',
    onSelect: () => {},
  },
  { id: 'theme', label: 'Switch theme', group: 'Actions', onSelect: () => {} },
];

export const Palette: Story = {
  name: 'CommandPalette',
  parameters: {
    docs: { description: { story: 'Type to filter, arrows to move, Enter to run, Esc to close.' } },
  },
  render: function Render() {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open the palette
        </Button>
        <CommandPalette open={open} onOpenChange={setOpen} commands={commands} />
      </>
    );
  },
};

export const Shortcuts: Story = {
  name: 'ShortcutsModal',
  render: function Render() {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Show shortcuts
        </Button>
        <ShortcutsModal
          open={open}
          onOpenChange={setOpen}
          groups={[
            {
              title: 'Navigation',
              shortcuts: [
                { keys: 'Ctrl+K', label: 'Search' },
                { keys: 'Ctrl+Shift+P', label: 'Command palette' },
                { keys: 'G then D', label: 'Go to day log' },
              ],
            },
            { title: 'Help', shortcuts: [{ keys: '?', label: 'Show shortcuts' }] },
          ]}
        />
      </>
    );
  },
};
