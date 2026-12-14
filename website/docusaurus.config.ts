import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {
  sharedColorMode,
  sharedDocsSidebar,
  sharedNavbarLogo,
  sharedFooterStyle,
  sharedFooterCopyright,
  sharedPrism,
} from './src/theme-shared/themeConfig';
import remarkSiteTokens from './src/plugins/siteTokens';

// Where the repo and site live. See MIGRATING.md before changing these.
const GITHUB_ORG = process.env.GITHUB_ORG ?? 'gayaldassanayake';
const GITHUB_REPO = process.env.GITHUB_REPO ?? 'context-engine-demo';
const GITHUB_BRANCH = process.env.GITHUB_BRANCH ?? 'main';
const SITE_URL = process.env.SITE_URL ?? `https://${GITHUB_ORG}.github.io`;
const BASE_URL = process.env.BASE_URL ?? `/${GITHUB_REPO}/`;

const REPO_URL = `https://github.com/${GITHUB_ORG}/${GITHUB_REPO}`;
const DEMO_SITE_URL = 'https://demo-context-engine.wdt.choreoapps.dev/';
const DEMO_ASK_URL = `${DEMO_SITE_URL}#ask`;
const DEMO_MCP_URL = `${DEMO_SITE_URL}#mcp`;

const siteTokens = {
  github_org: GITHUB_ORG,
  github_repo: GITHUB_REPO,
  branch: GITHUB_BRANCH,
  repo_url: REPO_URL,
  site_url: `${SITE_URL}${BASE_URL}`,
  demo_site_url: DEMO_SITE_URL,
  demo_ask_url: DEMO_ASK_URL,
  demo_mcp_url: DEMO_MCP_URL,
};

const config: Config = {
  title: 'Choreo Context Engine Demo',
  tagline: 'Demo agents for Context Engine',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: SITE_URL,
  baseUrl: BASE_URL,

  customFields: {
    githubOrg: GITHUB_ORG,
    githubRepo: GITHUB_REPO,
    githubBranch: GITHUB_BRANCH,
    repoUrl: REPO_URL,
    demoSiteUrl: DEMO_SITE_URL,
    demoAskUrl: DEMO_ASK_URL,
    demoMcpUrl: DEMO_MCP_URL,
  },

  organizationName: GITHUB_ORG,
  projectName: GITHUB_REPO,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [['./plugins/docusaurus-plugin-markdown-export', { tokens: siteTokens }]],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: `${REPO_URL}/tree/${GITHUB_BRANCH}/website/`,
          remarkPlugins: [[remarkSiteTokens, { tokens: siteTokens }]],
        },
        blog: false,
        theme: {
          customCss: ['./src/css/custom.css', './src/css/site.css'],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: sharedColorMode,
    docs: sharedDocsSidebar,
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
    navbar: {
      title: 'Choreo Context Engine Demo',
      logo: sharedNavbarLogo,
      items: [],
    },
    footer: {
      style: sharedFooterStyle,
      copyright: sharedFooterCopyright,
    },
    prism: sharedPrism,
  } satisfies Preset.ThemeConfig,
};

export default config;
