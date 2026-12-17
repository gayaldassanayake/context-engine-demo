"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Ejected from @docusaurus/theme-classic to add the sidebar actions (demo
 * site button, GitHub) below the doc links in the mobile drawer.
 *
 * Original: node_modules/@docusaurus/theme-classic/lib/theme/DocSidebar/Mobile/index.js
 */
var react_1 = require("react");
var clsx_1 = require("clsx");
var theme_common_1 = require("@docusaurus/theme-common");
var internal_1 = require("@docusaurus/theme-common/internal");
var DocSidebarItems_1 = require("@theme/DocSidebarItems");
var SidebarChrome_1 = require("@site/src/components/SidebarChrome");
function DocSidebarMobileSecondaryMenu(_a) {
    var sidebar = _a.sidebar, path = _a.path;
    var mobileSidebar = (0, internal_1.useNavbarMobileSidebar)();
    return (<>
      <ul className={(0, clsx_1.default)(theme_common_1.ThemeClassNames.docs.docSidebarMenu, 'menu__list')}>
        <DocSidebarItems_1.default items={sidebar} activePath={path} onItemClick={function (item) {
            if ((item.type === 'category' && item.href) || item.type === 'link') {
                mobileSidebar.toggle();
            }
        }} level={1}/>
      </ul>
      <SidebarChrome_1.SidebarActions />
    </>);
}
function DocSidebarMobile(props) {
    return <theme_common_1.NavbarSecondaryMenuFiller component={DocSidebarMobileSecondaryMenu} props={props}/>;
}
exports.default = react_1.default.memo(DocSidebarMobile);
