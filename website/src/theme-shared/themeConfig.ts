import { themes as prismThemes } from 'prism-react-renderer';

export const sharedColorMode = {
  defaultMode: 'light' as const,
  respectPrefersColorScheme: true,
};

export const sharedDocsSidebar = {
  sidebar: {
    autoCollapseCategories: true,
    hideable: true,
  },
};

export const sharedNavbarLogo = {
  alt: 'Choreo Labs',
  src: 'img/choreo-labs-mark-navy.svg',
  srcDark: 'img/choreo-labs-mark-white.svg',
};

export const sharedFooterStyle = 'dark' as const;

export const sharedFooterCopyright = `© ${new Date().getFullYear()} Choreo Labs LLC`;

export const sharedPrism = {
  theme: prismThemes.github,
  darkTheme: prismThemes.dracula,
  additionalLanguages: ['bash', 'json', 'yaml', 'toml', 'python'],
};
