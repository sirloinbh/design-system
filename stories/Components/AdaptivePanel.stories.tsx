import type { Meta, StoryObj } from '@storybook/react-vite';

import { AdaptivePanel } from '../../src/components/adaptive-panel/adaptive-panel';
import { Button } from '../../src/components/ui/button';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-adaptivepanel',
  title: 'Components/Overlay/AdaptivePanel',
  component: AdaptivePanel,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof AdaptivePanel>;

export default meta;
type Story = StoryObj<typeof meta>;

const body = (
  <p className="text-body-sm text-muted-foreground">
    Under 768px this is a bottom sheet you drag down to close. From 768px it is a drawer from the
    right edge.
  </p>
);

export const Closed: Story = {
  args: {
    title: 'Entry details',
    description: 'Edit the entry.',
    trigger: <Button>Open details</Button>,
    children: body,
    footer: <Button>Save</Button>,
  },
};

export const Open: Story = {
  args: { ...Closed.args, open: true, trigger: undefined },
};
