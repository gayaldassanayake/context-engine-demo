"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = NavbarContent;
var clsx_1 = require("clsx");
var theme_common_1 = require("@docusaurus/theme-common");
var internal_1 = require("@docusaurus/theme-common/internal");
var NavbarItem_1 = require("@theme/NavbarItem");
var ColorModeToggle_1 = require("@theme/Navbar/ColorModeToggle");
var Toggle_1 = require("@theme/Navbar/MobileSidebar/Toggle");
var Logo_1 = require("@theme/Navbar/Logo");
var styles_module_css_1 = require("./styles.module.css");
function useNavbarItems() {
    return (0, theme_common_1.useThemeConfig)().navbar.items;
}
function NavbarItems(_a) {
    var items = _a.items;
    return (<>
      {items.map(function (item, i) { return (<theme_common_1.ErrorCauseBoundary key={i} onError={function (error) {
                return new Error("A theme navbar item failed to render.\nPlease double-check the following navbar item (themeConfig.navbar.items) of your Docusaurus config:\n".concat(JSON.stringify(item, null, 2)), { cause: error });
            }}>
          <NavbarItem_1.default {...item}/>
        </theme_common_1.ErrorCauseBoundary>); })}
    </>);
}
function NavbarContent() {
    var mobileSidebar = (0, internal_1.useNavbarMobileSidebar)();
    var _a = (0, internal_1.splitNavbarItems)(useNavbarItems()), rightItems = _a[1];
    return (<div className="navbar__inner">
      <div className={(0, clsx_1.default)(theme_common_1.ThemeClassNames.layout.navbar.containerLeft, 'navbar__items', styles_module_css_1.default.logoZone)}>
        {!mobileSidebar.disabled && <Toggle_1.default />}
        <Logo_1.default />
      </div>
      <div className={(0, clsx_1.default)(theme_common_1.ThemeClassNames.layout.navbar.containerRight, 'navbar__items navbar__items--right', styles_module_css_1.default.rightZone)}>
        <ColorModeToggle_1.default className={styles_module_css_1.default.colorModeToggle}/>
        <NavbarItems items={rightItems}/>
      </div>
    </div>);
}
