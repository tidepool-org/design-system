const config = {
  framework: '@storybook/react-webpack5',
  stories: ['../src/**/*.stories.js'],
  addons: [
    '@storybook/addon-webpack5-compiler-babel',
    '@storybook/addon-a11y',
    '@storybook/addon-designs',
    '@storybook/addon-mcp',
  ],
};

export default config;
