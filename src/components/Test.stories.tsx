import type { Meta, StoryObj } from '@storybook/react';
import { Test } from './Test';

const meta = {
  title: 'Components/Test',
  component: Test,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'The content displayed in the header section',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes to apply',
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default state with three identical header elements
 */
export const Default: Story = {
  args: {},
};

/**
 * Custom content passed as children
 */
export const WithCustomContent: Story = {
  args: {
    children: (
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
          Custom Header
        </h1>
      </div>
    ),
  },
};

/**
 * Complex content with multiple elements
 */
export const WithComplexContent: Story = {
  args: {
    children: (
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-black">Custom Title</h2>
        <p className="text-lg text-gray-600">Some description text</p>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">Action</button>
      </div>
    ),
  },
};

/**
 * With custom className applied
 */
export const WithClassName: Story = {
  args: {
    className: 'bg-gray-100 p-4 rounded-lg',
  },
};
