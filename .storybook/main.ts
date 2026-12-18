import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  // Declaration bundles belong to the library build. Storybook has no dist/index.d.ts.
  viteFinal: async (config) => ({
    ...config,
    plugins: config.plugins?.filter(
      (plugin) => !plugin || !('name' in plugin) || plugin.name !== 'vite:dts',
    ),
  }),
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
}

export default config
