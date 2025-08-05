/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-onboarding',
    '@chromatic-com/storybook',
    '@storybook/addon-docs',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async config => {
    if (!config.build) {
      config.build = {};
    }
    config.build.target = [
      'es2022',
      'edge89',
      'firefox89',
      'chrome89',
      'safari15',
    ];
    return config;
  },
};
export default config;
