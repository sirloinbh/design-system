import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Label } from '../../src/components/ui/label';
import { MaskedInput } from '../../src/components/ui/masked-input';

function Demo({
  label,
  initial,
  ...props
}: { label: string; initial: string } & Partial<React.ComponentProps<typeof MaskedInput>>) {
  const [value, setValue] = useState(initial);
  return (
    <div className="flex flex-col gap-2">
      <Label>{label}</Label>
      <MaskedInput label={label} value={value} onValueChange={setValue} {...props} />
      <p className="text-caption text-muted-foreground">Value kept: {value || '(empty)'}</p>
    </div>
  );
}

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-masked-input',
  title: 'Components/Text input/Masked input',
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Money: Story = {
  render: () => <Demo label="Amount" initial="1250000" prefix="₩" unit="KRW" />,
};

export const Weight: Story = {
  render: () => <Demo label="Weight" initial="72.5" decimals={1} unit="kg" />,
};

export const Negative: Story = {
  render: () => <Demo label="Balance change" initial="-45000" allowNegative unit="KRW" />,
};
