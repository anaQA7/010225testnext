import type { Meta, StoryObj } from '@storybook/react';
import { DeepDive } from './DeepDive';

const meta = {
  title: 'Property/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'The title/heading of the expandable section',
    },
    content: {
      control: false,
      description: 'React node content displayed when expanded',
    },
    initialExpanded: {
      control: 'boolean',
      description: 'Whether the section starts expanded',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultCollapsed: Story = {
  args: {
    title: 'House Rules',
    content: (
      <div>
        <p>Check-in is after 3:00 PM and checkout is before 11:00 AM. No smoking, no pets, and no parties or events allowed.</p>
      </div>
    ),
    initialExpanded: false,
  },
};

export const InitiallyExpanded: Story = {
  args: {
    title: 'Cancellation Policy',
    content: (
      <div>
        <p className="mb-3">
          Free cancellation for 48 hours after booking. After that, cancel up to 7 days before check-in and get a 50% refund of the nightly rate, minus the service fee.
        </p>
        <p>
          Cancellations made less than 7 days before check-in are non-refundable. The cleaning fee is always refunded if you cancel before check-in.
        </p>
      </div>
    ),
    initialExpanded: true,
  },
};

export const RichContent: Story = {
  args: {
    title: 'Safety & Property Information',
    content: (
      <div className="space-y-3">
        <p><strong>Safety devices installed:</strong></p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>Smoke detector</li>
          <li>Carbon monoxide detector</li>
          <li>Fire extinguisher</li>
          <li>First aid kit</li>
        </ul>
        <p className="mt-4"><strong>Property features:</strong></p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>Pool without gate or safety fence</li>
          <li>Stairs without handrail access</li>
          <li>Nearby lake, river, or ocean</li>
        </ul>
        <p className="mt-4 text-xs text-foreground/70">
          Review our <a href="#" className="underline hover:text-primary">complete safety guidelines</a> before booking.
        </p>
      </div>
    ),
    initialExpanded: false,
  },
};

export const MultipleSections: Story = {
  render: () => (
    <div className="max-w-2xl space-y-6 p-8 bg-background">
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">
        Things to Know
      </h2>
      
      <DeepDive
        title="House Rules"
        content={
          <div className="space-y-2">
            <p>• Check-in: After 3:00 PM</p>
            <p>• Checkout: Before 11:00 AM</p>
            <p>• Maximum 6 guests</p>
            <p>• No smoking</p>
            <p>• No pets</p>
            <p>• No parties or events</p>
          </div>
        }
      />
      
      <DeepDive
        title="Health & Safety"
        content={
          <div className="space-y-3">
            <p>We're committed to providing a safe and clean environment for all guests.</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Enhanced cleaning protocol</li>
              <li>Smoke and carbon monoxide detectors installed</li>
              <li>Fire extinguisher available</li>
              <li>Pool area requires adult supervision</li>
            </ul>
          </div>
        }
      />
      
      <DeepDive
        title="Cancellation Policy"
        initialExpanded={true}
        content={
          <div>
            <p className="mb-3">
              <strong>Flexible cancellation:</strong> Free cancellation for 48 hours after booking.
            </p>
            <p className="mb-3">
              Cancel up to 7 days before check-in and get a 50% refund of the nightly rate (minus the service fee).
            </p>
            <p className="text-sm text-foreground/70">
              Cancellations made within 7 days of check-in are non-refundable.
            </p>
          </div>
        }
      />
    </div>
  ),
};
