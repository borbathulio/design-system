import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './alert.js';

const meta: Meta = {
  title: 'Components/Alert',
  component: 'ds-alert',
  args: { variant: 'info', heading: 'Heads up', dismissible: true },
  argTypes: { variant: { control: 'inline-radio', options: ['info', 'success', 'warning', 'danger'] } },
  render: (a) => html`
    <ds-alert variant=${a.variant} heading=${a.heading} ?dismissible=${a.dismissible}>
      A new version of the design system is available.
    </ds-alert>
  `,
};
export default meta;
type Story = StoryObj;

export const Default: Story = {};
export const Variants: Story = {
  render: () => html`
    <div style="display:flex;flex-direction:column;gap:12px;max-width:560px">
      <ds-alert heading="Info">Your trial ends in 7 days.</ds-alert>
      <ds-alert variant="success" heading="Saved">Your changes were published.</ds-alert>
      <ds-alert variant="warning" heading="Storage almost full">You have used 90% of your quota.</ds-alert>
      <ds-alert variant="danger" heading="Payment failed" dismissible>Update your card to keep your plan.</ds-alert>
    </div>
  `,
};
