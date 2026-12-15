/**
 * Ejected from @docusaurus/theme-classic. The navbar only shows below 997px
 * (see css/site.css): the sidebar toggle, the logo and the colour mode toggle. On desktop the doc
 * sidebar carries the brand and actions instead.
 *
 * Original: node_modules/@docusaurus/theme-classic/lib/theme/Navbar/Content/index.js
 */
import type { ReactNode } from 'react';
import clsx from 'clsx';
import { ThemeClassNames } from '@docusaurus/theme-common';
import { useNavbarMobileSidebar } from '@docusaurus/theme-common/internal';
import NavbarMobileSidebarToggle from '@theme/Navbar/MobileSidebar/Toggle';
import NavbarLogo from '@theme/Navbar/Logo';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';

import styles from './styles.module.css';

export default function NavbarContent(): ReactNode {
  const mobileSidebar = useNavbarMobileSidebar();
  return (
    <div className="navbar__inner">
      <div className={clsx(ThemeClassNames.layout.navbar.containerLeft, 'navbar__items', styles.logoZone)}>
        {!mobileSidebar.disabled && <NavbarMobileSidebarToggle />}
        <NavbarLogo />
      </div>
      <div className={clsx(ThemeClassNames.layout.navbar.containerRight, 'navbar__items', 'navbar__items--right')}>
        <NavbarColorModeToggle />
      </div>
    </div>
  );
}
