"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DocSidebarItemHtml;
var clsx_1 = require("clsx");
var theme_common_1 = require("@docusaurus/theme-common");
var styles_module_css_1 = require("./styles.module.css");
function DocSidebarItemHtml(_a) {
    var item = _a.item, level = _a.level, index = _a.index;
    var value = item.value, defaultStyle = item.defaultStyle, className = item.className, customProps = item.customProps;
    var portalSlotId = customProps === null || customProps === void 0 ? void 0 : customProps.portalSlotId;
    if (portalSlotId) {
        return (<li className={(0, clsx_1.default)(theme_common_1.ThemeClassNames.docs.docSidebarItemLink, theme_common_1.ThemeClassNames.docs.docSidebarItemLinkLevel(level), defaultStyle && [styles_module_css_1.default.menuHtmlItem, 'menu__list-item'], className)}>
        <div id={portalSlotId}/>
      </li>);
    }
    return (<li className={(0, clsx_1.default)(theme_common_1.ThemeClassNames.docs.docSidebarItemLink, theme_common_1.ThemeClassNames.docs.docSidebarItemLinkLevel(level), defaultStyle && [styles_module_css_1.default.menuHtmlItem, 'menu__list-item'], className)} 
    // eslint-disable-next-line react/no-danger
    dangerouslySetInnerHTML={{ __html: value }}/>);
}
