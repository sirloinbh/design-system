import type { Meta, StoryObj } from '@storybook/react-vite';

import { InfiniteScroll } from '../../src/components/long-list/infinite-scroll';
import { LoadMore } from '../../src/components/long-list/load-more';
import { VirtualizedList } from '../../src/components/long-list/virtualized-list';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-longlist',
  title: 'Components/Lists and tables/LongList',
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const items = Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Entry ${i + 1}` }));

export const Virtualized: Story = {
  render: () => (
    <VirtualizedList
      label="History"
      items={items}
      rowHeight={44}
      height={220}
      getKey={(item) => item.id}
      renderItem={(item) => (
        <div className="flex h-full items-center border-b px-3 text-body-sm">{item.name}</div>
      )}
    />
  ),
};

export const LoadMoreStates: Story = {
  render: () => (
    <div className="grid gap-6">
      <LoadMore hasMore onLoadMore={() => {}} />
      <LoadMore hasMore loading onLoadMore={() => {}} />
      <LoadMore hasMore error="Could not load more rows." onLoadMore={() => {}} />
      <LoadMore hasMore={false} loadedCount={120} onLoadMore={() => {}} />
    </div>
  ),
};

export const Infinite: Story = {
  render: () => (
    <InfiniteScroll hasMore onLoadMore={() => {}} rootMargin="0px">
      <ul>
        {items.slice(0, 3).map((item) => (
          <li key={item.id} className="border-b px-3 py-2 text-body-sm">
            {item.name}
          </li>
        ))}
      </ul>
    </InfiniteScroll>
  ),
};
