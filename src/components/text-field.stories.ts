import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './text-field.js';

const meta: Meta = {
  title: 'Components/Text Field',
  component: 'ds-text-field',
  args: { label: 'Email', placeholder: 'you@example.com', hint: 'We will never share your email.', error: '', required: false, disabled: false, type: 'email' },
  argTypes: { type: { control: 'select', options: ['text', 'email', 'password', 'search', 'tel', 'url', 'number'] } },
  render: (a) => html`
    <ds-text-field
      style="max-width:360px"
      label=${a.label}
      type=${a.type}
      placeholder=${ifDefined(a.placeholder)}
      hint=${ifDefined(a.hint || undefined)}
      error=${ifDefined(a.error || undefined)}
      ?required=${a.required}
      ?disabled=${a.disabled}
    ></ds-text-field>
  `,
};
export default meta;
type Story = StoryObj;

export const Default: Story = {};
export const Required: Story = { args: { required: true, hint: '' } };
export const WithError: Story = { args: { error: 'Please enter a valid email address.', hint: '' } };
export const Disabled: Story = { args: { disabled: true } };
