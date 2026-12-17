"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", { value: true });
var themeConfig_1 = require("./src/theme-shared/themeConfig");
var siteTokens_1 = require("./src/plugins/siteTokens");
// Where the repo and site live.
var GITHUB_ORG = (_a = process.env.GITHUB_ORG) !== null && _a !== void 0 ? _a : 'gayaldassanayake';
var GITHUB_REPO = (_b = process.env.GITHUB_REPO) !== null && _b !== void 0 ? _b : 'context-engine-demo';
var GITHUB_BRANCH = (_c = process.env.GITHUB_BRANCH) !== null && _c !== void 0 ? _c : 'main';
var SITE_URL = (_d = process.env.SITE_URL) !== null && _d !== void 0 ? _d : "https://".concat(GITHUB_ORG, ".github.io");
var BASE_URL = (_e = process.env.BASE_URL) !== null && _e !== void 0 ? _e : "/".concat(GITHUB_REPO, "/");
var REPO_URL = "https://github.com/".concat(GITHUB_ORG, "/").concat(GITHUB_REPO);
var DEMO_SITE_URL = 'https://demo-context-engine.wdt.choreoapps.dev/';
var DEMO_ASK_URL = "".concat(DEMO_SITE_URL, "#ask");
var DEMO_MCP_URL = "".concat(DEMO_SITE_URL, "#mcp");
var siteTokens = {
    github_org: GITHUB_ORG,
    github_repo: GITHUB_REPO,
    branch: GITHUB_BRANCH,
    repo_url: REPO_URL,
    site_url: "".concat(SITE_URL).concat(BASE_URL),
    demo_site_url: DEMO_SITE_URL,
    demo_ask_url: DEMO_ASK_URL,
    demo_mcp_url: DEMO_MCP_URL,
};
var config = {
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
                    editUrl: "".concat(REPO_URL, "/tree/").concat(GITHUB_BRANCH, "/website/"),
                    remarkPlugins: [[siteTokens_1.default, { tokens: siteTokens }]],
                },
                blog: false,
                theme: {
                    customCss: ['./src/css/custom.css', './src/css/site.css'],
                },
            },
        ],
    ],
    themeConfig: {
        colorMode: themeConfig_1.sharedColorMode,
        docs: themeConfig_1.sharedDocsSidebar,
        tableOfContents: {
            minHeadingLevel: 2,
            maxHeadingLevel: 3,
        },
        navbar: {
            title: 'Choreo Context Engine',
            logo: themeConfig_1.sharedNavbarLogo,
            items: [
                __assign(__assign({}, themeConfig_1.sharedGithubNavbarItem), { href: REPO_URL, 'aria-label': 'GitHub repository' }),
                {
                    html: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Demo Site',
                    href: DEMO_SITE_URL,
                    position: 'right',
                    className: 'navbar-download-btn',
                    'aria-label': 'Open the demo site',
                },
            ],
        },
        footer: {
            style: themeConfig_1.sharedFooterStyle,
            copyright: themeConfig_1.sharedFooterCopyright,
        },
        prism: themeConfig_1.sharedPrism,
    },
};
exports.default = config;
