import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'DS — Lit Web Components Design System',
    brandUrl: 'https://github.com/borbathulio/design-system',
    colorPrimary: '#2563eb',
    colorSecondary: '#2563eb',
  }),
});
