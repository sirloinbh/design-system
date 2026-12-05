import type { Meta, StoryObj } from '@storybook/react-vite';

import { ScrollShadows } from '../../src/components/scroll-aids/scroll-shadows';
import { StickyActionBar } from '../../src/components/scroll-aids/sticky-action-bar';
import { Button } from '../../src/components/ui/button';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-scrollaids',
  title: 'Components/Navigation/ScrollAids',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const rows = Array.from({ length: 20 }, (_, i) => `Entry ${i + 1}`);

export const Shadows: Story = {
  name: 'ScrollShadows',
  parameters: {
    docs: {
      description: {
        story: 'The soft edge shows where more content is hidden; it follows the scroll position.',
      },
    },
  },
  render: () => (
    <ScrollShadows label="Entries" className="h-48 max-w-sm rounded-md border">
      <ul className="p-3 text-body-sm">
        {rows.map((row) => (
          <li key={row} className="py-2">
            {row}
          </li>
        ))}
      </ul>
    </ScrollShadows>
  ),
};

export const ActionBar: Story = {
  name: 'StickyActionBar',
  parameters: {
    docs: {
      description: {
        story:
          'The actions stay at the bottom of the scrolling form. On a phone they stack, the primary one first.',
      },
    },
  },
  render: () => (
    <div className="h-72 max-w-sm overflow-y-auto rounded-md border [--page-x:1rem]">
      <div className="flex flex-col gap-3 p-4 text-body-sm">
        {rows.slice(0, 12).map((row) => (
          <p key={row}>{row}: a field would go here.</p>
        ))}
      </div>
      <StickyActionBar label="Form actions">
        <Button>Save</Button>
        <Button variant="outline">Cancel</Button>
      </StickyActionBar>
    </div>
  ),
};
