import type { StorybookConfig } from '@storybook/web-components-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.ts'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y'],
  framework: { name: '@storybook/web-components-vite', options: {} },
  docs: { autodocs: 'tag' },
  core: { disableTelemetry: true },
};

export default config;
