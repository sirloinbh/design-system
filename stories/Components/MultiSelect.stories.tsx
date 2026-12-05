import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { MultiSelect } from '../../src/components/multi-select/multi-select';
import { TagInput } from '../../src/components/multi-select/tag-input';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-multiselect',
  title: 'Components/Selection/MultiSelect',
  decorators: [
    (Story) => (
      <div className="min-h-64 max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Multi: Story = {
  name: 'MultiSelect',
  render: function Render() {
    const [value, setValue] = useState(['React', 'Go']);
    return (
      <MultiSelect
        aria-label="Languages"
        listLabel="Language choices"
        placeholder="Add a language"
        options={['React', 'Rust', 'Go', 'TypeScript', 'Python']}
        value={value}
        onValueChange={setValue}
      />
    );
  },
};

export const Tags: Story = {
  name: 'TagInput',
  render: function Render() {
    const [value, setValue] = useState(['health', 'weekly']);
    return (
      <TagInput
        aria-label="Tags"
        placeholder="Type a tag, press Enter"
        value={value}
        onValueChange={setValue}
      />
    );
  },
};
