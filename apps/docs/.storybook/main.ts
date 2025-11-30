import type { StorybookConfig } from '@storybook/nextjs'

const config: StorybookConfig = {
  stories: [
    '../src/stories/docs/KalpaIntroduction.mdx',
    // '../src/**/*.mdx',
    // '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    {
      directory: '../src/stories',
      files: '**/*.stories.@(js|jsx|mjs|ts|tsx)',
      titlePrefix: '@kalpa-web/docs',
    },
    {
      directory: '../src/stories',
      files: '**/*.mdx',
      titlePrefix: '@kalpa-web/docs',
    },
    // {
    //   directory: "../../cms-app/src/**/*.mdx",
    //   files: "../../cms-app/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    //   titlePrefix: "cms-app"
    // },
    // {
    //   directory: "../../web-app/src/**/*.mdx",
    //   files: "../../web-app/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    //   titlePrefix: "web-app"
    // }
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-onboarding',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/nextjs',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
}
export default config
