import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Choreo Context Engine demo agents',
  tagline: 'Agents that read from a Choreo Context Engine',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://gayaldassanayake.github.io',
  baseUrl: '/hhm_agents/',

  organizationName: 'gayaldassanayake',
  projectName: 'hhm_agents',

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
          href: 'https://github.com/gayaldassanayake/hhm_agents',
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
