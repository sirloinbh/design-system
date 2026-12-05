import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { FileUpload } from '../../src/components/file-upload/file-upload';
import type { UploadItem } from '../../src/components/file-upload/upload-files';
import { UploadQueue } from '../../src/components/file-upload/upload-queue';

const meta = {
  // The id keeps the story links and screenshot names stable; the title groups the story by Atlas category.
  id: 'components-fileupload',
  title: 'Components/Special input/FileUpload',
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

export const Zone: Story = {
  render: () => (
    <FileUpload accept="image/*,.pdf" maxSize={5 * 1024 * 1024} maxFiles={5} onFiles={() => {}} />
  ),
};

const sample = (name: string, type: string, size: number): File => {
  const file = new File(['x'], name, { type });
  Object.defineProperty(file, 'size', { value: size });
  return file;
};

export const Queue: Story = {
  render: function Render() {
    const [items, setItems] = useState<UploadItem[]>([
      { id: '1', file: sample('receipt.pdf', 'application/pdf', 240_000), status: 'done' },
      {
        id: '2',
        file: sample('scan-2.pdf', 'application/pdf', 3_400_000),
        status: 'uploading',
        progress: 62,
      },
      { id: '3', file: sample('notes.pdf', 'application/pdf', 90_000), status: 'queued' },
      {
        id: '4',
        file: sample('photo.pdf', 'application/pdf', 8_900_000),
        status: 'error',
        error: 'The connection was lost',
      },
    ]);
    return (
      <UploadQueue
        items={items}
        onRemove={(id) => setItems((list) => list.filter((item) => item.id !== id))}
        onRetry={(id) =>
          setItems((list) =>
            list.map((item) => (item.id === id ? { ...item, status: 'queued' as const } : item)),
          )
        }
      />
    );
  },
};
