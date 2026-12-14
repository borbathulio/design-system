import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './card.js';
import './button.js';
import './badge.js';

const meta: Meta = {
  title: 'Components/Card',
  component: 'ds-card',
  args: { elevated: false },
  render: (a) => html`
    <ds-card ?elevated=${a.elevated} style="max-width:360px">
      <span slot="header">Design tokens <ds-badge variant="success">v0.1</ds-badge></span>
      Colors, spacing and typography are exposed as CSS custom properties, so every component can be themed without a build step.
      <ds-button slot="footer" variant="ghost">Learn more</ds-button>
      <ds-button slot="footer">Get started</ds-button>
    </ds-card>
  `,
};
export default meta;
type Story = StoryObj;

export const Default: Story = {};
export const Elevated: Story = { args: { elevated: true } };
