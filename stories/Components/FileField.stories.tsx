import type { Meta, StoryObj } from '@storybook/react-vite';

import { FileField } from '../../src/components/file-field/file-field';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-filefield',
  title: 'Components/Special input/FileField',
  component: FileField,
  args: { onFiles: () => {} },
} satisfies Meta<typeof FileField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomLabel: Story = { args: { children: 'Import a backup', accept: '.json' } };

export const Disabled: Story = { args: { disabled: true } };

export const ShowFileName: Story = { args: { showFileName: true } };
