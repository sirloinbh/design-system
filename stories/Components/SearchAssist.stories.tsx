import type { Meta, StoryObj } from '@storybook/react-vite';

import { RecentSearches } from '../../src/components/search-assist/recent-searches';
import { SearchSuggestions } from '../../src/components/search-assist/search-suggestions';
import { SearchTermHighlight } from '../../src/components/search-assist/search-term-highlight';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-searchassist',
  title: 'Components/Search and discovery/SearchAssist',
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Suggestions: Story = {
  render: () => (
    <SearchSuggestions
      query="food"
      suggestions={['Food', 'Food delivery', 'Fast food', 'Pet food']}
      onSelect={() => {}}
    />
  ),
};

export const SuggestionsEmpty: Story = {
  render: () => (
    <SearchSuggestions
      query="zzz"
      suggestions={[]}
      onSelect={() => {}}
      emptyMessage="No suggestions"
    />
  ),
};

export const Recent: Story = {
  render: () => (
    <RecentSearches
      items={['rent december', 'coffee', 'train pass']}
      onSelect={() => {}}
      onRemove={() => {}}
      onClear={() => {}}
    />
  ),
};

export const Highlight: Story = {
  render: () => (
    <p className="text-body-sm">
      <SearchTermHighlight text="Monthly food budget for the family" query="food month" />
    </p>
  ),
};
