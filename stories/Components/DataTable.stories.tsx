import type { Meta, StoryObj } from '@storybook/react-vite';

import { type Column, DataTable, Pagination } from '../../src/components/table/data-table';
import { Button } from '../../src/components/ui/button';

type Row = { id: string; item: string; category: string; amount: number; date: string };

const rows: Row[] = Array.from({ length: 23 }, (_, i) => ({
  id: String(i + 1),
  item:
    ['Coffee beans', 'Train pass', 'Notebook', 'Headphones', 'Groceries', 'Gym'][i % 6] +
    ` #${i + 1}`,
  category: ['Food', 'Transport', 'Study', 'Hobby', 'Food', 'Health'][i % 6],
  amount: 3000 + ((i * 7919) % 90000),
  date: `2026-11-${String((i % 28) + 1).padStart(2, '0')}`,
}));

const columns: Column<Row>[] = [
  { id: 'item', header: 'Item', cell: (r) => r.item, value: (r) => r.item, sticky: true },
  { id: 'category', header: 'Category', cell: (r) => r.category, value: (r) => r.category },
  {
    id: 'amount',
    header: 'Amount',
    cell: (r) => `${r.amount.toLocaleString('en-US')} KRW`,
    value: (r) => r.amount,
    numeric: true,
  },
  { id: 'date', header: 'Date', cell: (r) => r.date, value: (r) => r.date, defaultHidden: true },
];

const meta = {
  id: 'components-datatable',
  title: 'Components/Lists and tables/DataTable',
  component: DataTable<Row>,
  args: { caption: 'Spending', columns, rows, rowKey: (r: Row) => r.id, pageSize: 8 },
  decorators: [
    (Story) => (
      <div className="w-[40rem] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DataTable<Row>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SortedByAmount: Story = {
  args: { initialSort: { id: 'amount', direction: 'desc' } },
};

export const Cards: Story = { args: { phone: 'cards' } };

export const Selectable: Story = {
  args: {
    selectable: true,
    rowLabel: (r: Row) => r.item,
    bulkActions: ({ clear }: { clear: () => void }) => (
      <Button variant="destructive" size="sm" onClick={clear}>
        Delete selected
      </Button>
    ),
  },
};

export const NoTools: Story = {
  args: { filterable: false, columnToggle: false, pageSize: 0, rows: rows.slice(0, 5) },
};

export const PaginationOnly: StoryObj<typeof Pagination> = {
  render: () => <Pagination page={2} pageCount={5} onPageChange={() => {}} />,
};
