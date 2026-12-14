import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { fn } from '@storybook/test';
import './button.js';

const meta: Meta = {
  title: 'Components/Button',
  component: 'ds-button',
  args: { label: undefined, variant: 'primary', size: 'md', disabled: false, loading: false, onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  render: (args) => html`
    <ds-button variant=${args.variant} size=${args.size} ?disabled=${args.disabled} ?loading=${args.loading} @click=${args.onClick}>
      Button
    </ds-button>
  `,
};
export default meta;
type Story = StoryObj;

export const Primary: Story = {};

export const Variants: Story = {
  render: () => html`
    <div style="display:flex;gap:12px;flex-wrap:wrap">
      <ds-button variant="primary">Primary</ds-button>
      <ds-button variant="secondary">Secondary</ds-button>
      <ds-button variant="ghost">Ghost</ds-button>
      <ds-button variant="danger">Danger</ds-button>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display:flex;gap:12px;align-items:center">
      <ds-button size="sm">Small</ds-button>
      <ds-button size="md">Medium</ds-button>
      <ds-button size="lg">Large</ds-button>
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display:flex;gap:12px">
      <ds-button disabled>Disabled</ds-button>
      <ds-button loading>Saving…</ds-button>
      <ds-button variant="secondary">
        <svg slot="prefix" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="12" r="3"></circle><path d="M12 1v4m0 14v4M4.2 4.2l2.9 2.9m9.8 9.8 2.9 2.9M1 12h4m14 0h4M4.2 19.8l2.9-2.9m9.8-9.8 2.9-2.9"></path>
        </svg>
        With icon
      </ds-button>
    </div>
  `,
};
