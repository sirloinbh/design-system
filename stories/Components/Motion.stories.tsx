import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';

import { Collapse } from '../../src/components/motion/collapse';
import { PageTransition, Reveal, Stagger } from '../../src/components/motion/reveal';
import { Button } from '../../src/components/ui/button';

// Motion on the shared tokens. The showcase screenshots disable animations, so they capture the settled state; try the buttons to see the motion.
const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-motion',
  title: 'Components/Motion/Motion',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const Box = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-md border border-border bg-card p-4 text-body-sm text-card-foreground">
    {children}
  </div>
);

export const Variants: Story = {
  render: () => (
    <div className="grid max-w-md gap-3">
      {(['fade', 'slide-up', 'slide-down', 'slide-start', 'slide-end', 'pop'] as const).map(
        (variant) => (
          <Reveal key={variant} variant={variant}>
            <Box>{variant}</Box>
          </Reveal>
        ),
      )}
    </div>
  ),
};

export const StaggeredList: Story = {
  render: () => (
    <Stagger as="ul" className="grid max-w-md list-none gap-2 p-0">
      {['Squat', 'Bench press', 'Row', 'Plank'].map((name) => (
        <Box key={name}>{name}</Box>
      ))}
    </Stagger>
  ),
};

export const PageChange: Story = {
  render: function Render() {
    const [route, setRoute] = React.useState('/today');
    return (
      <div className="grid max-w-md gap-3">
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={() => setRoute('/today')}>
            Today
          </Button>
          <Button type="button" variant="outline" onClick={() => setRoute('/week')}>
            Week
          </Button>
        </div>
        <PageTransition routeKey={route}>
          <Box>Screen: {route}</Box>
        </PageTransition>
      </div>
    );
  },
};

export const ExpandCollapse: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(true);
    return (
      <div className="grid max-w-md gap-2">
        <Button
          type="button"
          variant="outline"
          aria-expanded={open}
          aria-controls="more-details"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Hide details' : 'Show details'}
        </Button>
        <Collapse open={open} id="more-details">
          <Box>Details that open and close with the shared duration and ease.</Box>
        </Collapse>
      </div>
    );
  },
};
