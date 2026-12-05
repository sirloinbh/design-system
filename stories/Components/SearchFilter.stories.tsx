import type { Meta, StoryObj } from '@storybook/react-vite';

import { FilterChip } from '../../src/components/search-filter/filter-chip';
import { SearchFilters } from '../../src/components/search-filter/search-filters';
import { SearchSort } from '../../src/components/search-filter/search-sort';

const meta = {
  id: 'components-searchfilter',
  title: 'Components/Search and discovery/SearchFilter',
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const groups = [
  {
    id: 'category',
    label: 'Category',
    options: [
      { value: 'food', label: 'Food' },
      { value: 'rent', label: 'Rent' },
      { value: 'travel', label: 'Travel' },
    ],
    value: ['food', 'travel'],
  },
  {
    id: 'month',
    label: 'Month',
    options: [
      { value: '2026-11', label: 'November' },
      { value: '2026-12', label: 'December' },
    ],
    value: ['2026-12'],
  },
];

export const Filters: Story = {
  render: () => <SearchFilters groups={groups} onChange={() => {}} onClearAll={() => {}} />,
};

export const FiltersNoneActive: Story = {
  render: () => (
    <SearchFilters
      groups={groups.map((group) => ({ ...group, value: [] }))}
      onChange={() => {}}
      onClearAll={() => {}}
    />
  ),
};

export const Chip: Story = {
  render: () => <FilterChip label="Category" value="Food" onRemove={() => {}} />,
};

export const Sort: Story = {
  render: () => (
    <SearchSort
      value="newest"
      onChange={() => {}}
      options={[
        { value: 'newest', label: 'Newest first' },
        { value: 'oldest', label: 'Oldest first' },
        { value: 'amount', label: 'Amount, high to low' },
      ]}
    />
  ),
};
