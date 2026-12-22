import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../../src/components/ui/button';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '../../src/components/ui/context-menu';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '../../src/components/ui/hover-card';
import { IconButton } from '../../src/components/ui/icon-button';
import { Popover, PopoverContent, PopoverTrigger } from '../../src/components/ui/popover';
import { Tooltip, TooltipProvider } from '../../src/components/ui/tooltip';
import { SearchIcon } from '../../src/lib/icons';

const meta = {
  id: 'components-smalloverlays',
  title: 'Components/Overlay/SmallOverlays',
  decorators: [
    (Story) => (
      <div className="flex min-h-48 items-start p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const PopoverOpen: Story = {
  name: 'Popover open',
  render: () => (
    <Popover defaultOpen>
      <PopoverTrigger asChild>
        <Button variant="outline">Filter</Button>
      </PopoverTrigger>
      <PopoverContent aria-label="Filter options" align="start">
        <p className="text-body-sm">Show only entries from the last 30 days.</p>
      </PopoverContent>
    </Popover>
  ),
};

export const TooltipOpen: Story = {
  name: 'Tooltip open',
  render: () => (
    <TooltipProvider>
      <Tooltip content="Delete the entry" defaultOpen side="bottom">
        <Button variant="outline">Delete</Button>
      </Tooltip>
    </TooltipProvider>
  ),
};

export const IconButtonTooltip: Story = {
  name: 'Icon button with tooltip',
  render: () => (
    <TooltipProvider>
      <IconButton label="Search this app" defaultOpen side="bottom">
        <SearchIcon aria-hidden />
      </IconButton>
    </TooltipProvider>
  ),
};

export const HoverCardOpen: Story = {
  name: 'Hover card open',
  render: () => (
    <HoverCard defaultOpen>
      <HoverCardTrigger asChild>
        <a href="#kim" className="text-body-sm text-primary underline">
          Kim
        </a>
      </HoverCardTrigger>
      <HoverCardContent align="start">
        <p className="text-body-sm">Owner of the workspace. Joined in 2026.</p>
      </HoverCardContent>
    </HoverCard>
  ),
};

export const ContextMenuClosed: Story = {
  name: 'Context menu (right click)',
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-24 w-64 items-center justify-center rounded-md border border-dashed text-body-sm">
        Right click or long press here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};
