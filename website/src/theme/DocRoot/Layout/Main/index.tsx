/**
 * Swizzled from @docusaurus/theme-classic to add a top bar on desktop that
 * carries the colour mode toggle and the GitHub link at the top right, where
 * the docs-integrator navbar has them. Below 997px the mobile navbar carries
 * the toggle and the menu panel the GitHub link.
 *
 * Original: node_modules/@docusaurus/theme-classic/lib/theme/DocRoot/Layout/Main/index.js
 */
import type { ReactNode } from 'react';
import clsx from 'clsx';
import { useDocsSidebar } from '@docusaurus/plugin-content-docs/client';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import { GithubLink } from '@site/src/components/SidebarChrome';
import type { Props } from '@theme/DocRoot/Layout/Main';

import styles from './styles.module.css';

export default function DocRootLayoutMain({ hiddenSidebarContainer, children }: Props): ReactNode {
  const sidebar = useDocsSidebar();
  return (
    <main
      className={clsx(
        styles.docMainContainer,
        (hiddenSidebarContainer || !sidebar) && styles.docMainContainerEnhanced,
      )}>
      <div className={styles.topBar}>
        <NavbarColorModeToggle className={styles.colorModeToggle} />
        <span className={styles.iconDivider} aria-hidden="true" />
        <GithubLink />
      </div>
      <div
        className={clsx(
          'container padding-top--md padding-bottom--lg',
          styles.docItemWrapper,
          hiddenSidebarContainer && styles.docItemWrapperEnhanced,
        )}>
        {children}
      </div>
    </main>
  );
}
