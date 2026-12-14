import type { Meta, StoryObj } from '@storybook/react-vite';

import { AccountMenu } from '../../src/components/account-menu/account-menu';

const meta = {
  title: 'Layout/AccountMenu',
  component: AccountMenu,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'The avatar button for the top bar. It opens a menu with the name, email and plan, a "My account" link and "Sign out". Keyboard: Enter or Space opens, arrows move, Escape closes and returns focus to the button. Without a picture it shows initials.',
      },
    },
  },
  args: {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    plan: 'Free',
    accountHref: 'https://auth.daysofme.com/account',
    onSignOut: () => {},
  },
  decorators: [
    (Story) => (
      <div className="flex min-h-72 justify-end rounded-md border p-2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AccountMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = { name: 'Initials' };

export const Open: Story = {
  name: 'Open menu',
  play: ({ canvasElement }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>(
      '[data-slot="account-menu-trigger"]',
    );
    button?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  },
};

export const WithPicture: Story = {
  name: 'With picture',
  args: {
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%236d5dfc'/><circle cx='16' cy='13' r='6' fill='white'/><rect x='6' y='22' width='20' height='10' rx='5' fill='white'/></svg>",
  },
};

export const LongNames: Story = {
  name: 'Long name and email',
  args: {
    name: 'Bartholomew Featherstonehaugh-Cholmondeley',
    email: 'bartholomew.featherstonehaugh.cholmondeley@example-company.com',
  },
};
