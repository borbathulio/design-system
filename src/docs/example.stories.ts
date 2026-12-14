import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../index.js';

const meta: Meta = { title: 'Examples/Account Settings', tags: ['!autodocs'], parameters: { layout: 'padded' } };
export default meta;

export const AccountSettings: StoryObj = {
  name: 'Account Settings',
  render: () => html`
    <ds-card elevated style="max-width:640px">
      <span slot="header">Account settings <ds-badge variant="success">Pro</ds-badge></span>
      <ds-tabs label="Account settings">
        <ds-tab-panel label="Profile">
          <div style="display:flex;flex-direction:column;gap:16px">
            <ds-text-field label="Full name" value="Ada Lovelace" required></ds-text-field>
            <ds-text-field label="Email" type="email" value="ada@" error="Please enter a valid email address."></ds-text-field>
            <ds-switch checked>Email notifications</ds-switch>
            <ds-checkbox checked>Show my profile publicly</ds-checkbox>
            <ds-alert variant="success" heading="Profile updated">Your changes were saved.</ds-alert>
          </div>
        </ds-tab-panel>
        <ds-tab-panel label="Security">Manage your password and two-factor authentication.</ds-tab-panel>
        <ds-tab-panel label="Billing">View invoices and change your plan.</ds-tab-panel>
      </ds-tabs>
      <ds-button slot="footer" variant="secondary">Cancel</ds-button>
      <ds-button slot="footer">Save changes</ds-button>
    </ds-card>
  `,
};
