import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './badge.js';

const meta: Meta = {
  title: 'Components/Badge',
  component: 'ds-badge',
  args: { variant: 'accent' },
  argTypes: { variant: { control: 'inline-radio', options: ['neutral', 'accent', 'success', 'warning', 'danger'] } },
  render: (a) => html`<ds-badge variant=${a.variant}>Badge</ds-badge>`,
};
export default meta;
type Story = StoryObj;

export const Default: Story = {};
export const Variants: Story = {
  render: () => html`
    <div style="display:flex;gap:8px">
      <ds-badge>Neutral</ds-badge>
      <ds-badge variant="accent">New</ds-badge>
      <ds-badge variant="success">Active</ds-badge>
      <ds-badge variant="warning">Pending</ds-badge>
      <ds-badge variant="danger">Failed</ds-badge>
    </div>
  `,
};
