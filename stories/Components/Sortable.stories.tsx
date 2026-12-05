import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';

import type { Column } from '../../src/components/sortable/move';
import { KanbanBoard, SortableList } from '../../src/components/sortable/sortable';

// Reorder by dragging the grip, or by keyboard: Space picks up, arrows move, Space drops, Escape cancels.
const meta = {
  id: 'components-sortable',
  title: 'Components/Lists and tables/Sortable',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

type Item = { id: string; name: string };
const item = (id: string, name: string): Item => ({ id, name });

export const List: Story = {
  render: function Render() {
    const [items, setItems] = React.useState([
      item('squat', 'Squat'),
      item('bench', 'Bench press'),
      item('row', 'Barbell row'),
      item('plank', 'Plank'),
    ]);
    return (
      <div className="max-w-sm">
        <SortableList
          label="Workout order"
          items={items}
          getId={(i) => i.id}
          getLabel={(i) => i.name}
          renderItem={(i) => i.name}
          onChange={setItems}
        />
      </div>
    );
  },
};

export const Board: Story = {
  render: function Render() {
    const [columns, setColumns] = React.useState<Column<Item>[]>([
      { id: 'todo', title: 'To do', items: [item('a', 'Plan the week'), item('b', 'Buy oats')] },
      { id: 'doing', title: 'Doing', items: [item('c', 'Run 5 km')] },
      { id: 'done', title: 'Done', items: [] },
    ]);
    return (
      <KanbanBoard
        columns={columns}
        getId={(i) => i.id}
        getLabel={(i) => i.name}
        renderCard={(i) => i.name}
        onChange={setColumns}
      />
    );
  },
};
