import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Choreo Context Engine demo agents',
  tagline: 'Demo agents for Choreo Context Engine',
  favicon: 'img/choreo-favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://gayaldassanayake.github.io',
  baseUrl: '/context-engine-demo/',

  organizationName: 'gayaldassanayake',
  projectName: 'context-engine-demo',

  onBrokenLinks: 'throw',

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Choreo Context Engine demo agents',
      items: [
        {
          href: 'https://demo-context-engine.wdt.choreoapps.dev/',
          label: 'Demo site',
          position: 'right',
        },
        {
          href: 'https://github.com/gayaldassanayake/context-engine-demo',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} WSO2 LLC.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'toml', 'python'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
