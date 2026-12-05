import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { RadioCard, RadioGroup, RadioOption } from '../../src/components/ui/radio-group';
import { Slider } from '../../src/components/ui/slider';

function GroupDemo({ cards = false }: { cards?: boolean }) {
  const [value, setValue] = useState('standard');
  const Item = cards ? RadioCard : RadioOption;
  return (
    <RadioGroup aria-label="Delivery" value={value} onValueChange={setValue}>
      <Item value="standard" label="Standard" description="Arrives in 3 to 5 days" />
      <Item value="express" label="Express" description="Arrives tomorrow" />
      <Item value="pickup" label="Pick up" description="Ready in an hour" disabled />
    </RadioGroup>
  );
}

function SliderDemo() {
  const [value, setValue] = useState([6]);
  return (
    <Slider
      label="Effort"
      value={value}
      onValueChange={setValue}
      min={1}
      max={10}
      format={(v) => `${v} of 10`}
    />
  );
}

function RangeDemo() {
  const [value, setValue] = useState([20000, 80000]);
  return (
    <Slider
      label="Price"
      value={value}
      onValueChange={setValue}
      min={0}
      max={100000}
      step={1000}
      format={(v) => `${v.toLocaleString('en-US')} KRW`}
    />
  );
}

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-radio-group-and-slider',
  title: 'Components/Selection/Radio group and slider',
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Group: Story = { render: () => <GroupDemo /> };

export const Cards: Story = { render: () => <GroupDemo cards /> };

export const SingleSlider: Story = { render: () => <SliderDemo /> };

export const RangeSlider: Story = { render: () => <RangeDemo /> };
