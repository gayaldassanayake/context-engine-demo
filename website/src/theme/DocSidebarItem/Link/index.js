"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DocSidebarItemLink;
/**
 * Swizzled from @docusaurus/theme-classic -- identical to stock except
 * LinkLabel optionally renders an icon before the label, via `railIconFor`
 * (the same lookup DocSidebarItem/Category already uses for its own
 * level-1 icons, and the collapsed icon rail uses for every top-level
 * item regardless of type). Needed because a bare top-level
 * `{ type: 'doc' }` item -- "Overview" on this branch -- has no category
 * to carry that icon; without this swizzle it's the one top-level
 * sidebar item with no icon in the full (uncollapsed) view, even though
 * it already gets one in the collapsed rail.
 *
 * Also renders an icon at any level below 1 for CONNECTOR_SUBPAGE_LABELS
 * (Setup Guide/Actions/Triggers/Example) -- a deliberate, narrow
 * exception to the level-1-only rule, not a general "nested items get
 * icons" change. It's safe here specifically because the scoped sidebar
 * (see DocRoot/Layout/Sidebar) only ever expands one connector's own
 * category at a time: at most 4 of these icons are ever on screen
 * together, not 165 connectors' worth. Not pinned to one exact level --
 * DocRoot/Layout/Sidebar's scopeSidebarToConnector flattens these to
 * level 2 (no separate connector-name row of their own), but the label
 * check alone is specific enough that an exact level number isn't load-
 * bearing for correctness.
 *
 * Original: node_modules/@docusaurus/theme-classic/lib/theme/DocSidebarItem/Link/index.js
 * Keep this file in sync if you bump the @docusaurus/theme-classic major version.
 */
var react_1 = require("react");
var clsx_1 = require("clsx");
var theme_common_1 = require("@docusaurus/theme-common");
var client_1 = require("@docusaurus/plugin-content-docs/client");
var Link_1 = require("@docusaurus/Link");
var isInternalUrl_1 = require("@docusaurus/isInternalUrl");
var ExternalLink_1 = require("@theme/Icon/ExternalLink");
var icons_1 = require("@site/src/theme/DocSidebar/Desktop/icons");
var styles_module_css_1 = require("./styles.module.css");
// Every connector's Setup Guide/Actions/Triggers/Example page uses
// exactly this frontmatter `title` -- enforced across all ~165
// connectors (see HOW_TO_ADD_A_CONNECTOR_DOCUMENTATION.md on wso2-connectors), so no
// alias/plural variants are needed here.
var CONNECTOR_SUBPAGE_LABELS = new Set(['setup guide', 'actions', 'triggers', 'example']);
function hasIcon(level, label) {
    return level === 1 || (level > 1 && CONNECTOR_SUBPAGE_LABELS.has(label.trim().toLowerCase()));
}
/** `badge` mirrors DocSidebarItem/Category's own `customProps.badge` --
 * e.g. the connector catalog's pinned row, which DocRoot/Layout/Sidebar's
 * `asPlainLink` renders through this component (not Category) whenever
 * it isn't scoped down to one connector's own category. Same markup/
 * classnames as CategoryLinkLabel's badge, so custom.css's
 * `.catalog-pinned-row` styling applies identically either way. */
function LinkLabel(_a) {
    var label = _a.label, level = _a.level, badge = _a.badge;
    var showIcon = hasIcon(level, label);
    return (<span className={(0, clsx_1.default)(styles_module_css_1.default.linkLabel, showIcon && styles_module_css_1.default.linkLabelTop)}>
      {showIcon && <span className={styles_module_css_1.default.linkIcon}>{(0, icons_1.railIconFor)(label)}</span>}
      {badge ? (<span className={(0, clsx_1.default)(styles_module_css_1.default.linkTextCol, 'sidebar-category-badge-wrap')}>
          <span className={(0, clsx_1.default)(styles_module_css_1.default.linkTextOneLine, 'sidebar-category-label')}>{label}</span>
          <span className={(0, clsx_1.default)(styles_module_css_1.default.linkBadge, 'sidebar-category-badge')}>{badge}</span>
        </span>) : (label)}
    </span>);
}
function DocSidebarItemLink(_a) {
    var item = _a.item, onItemClick = _a.onItemClick, activePath = _a.activePath, level = _a.level, index = _a.index, props = __rest(_a, ["item", "onItemClick", "activePath", "level", "index"]);
    var href = item.href, label = item.label, className = item.className, autoAddBaseUrl = item.autoAddBaseUrl, customProps = item.customProps;
    var isActive = (0, client_1.isActiveSidebarItem)(item, activePath);
    var isInternalLink = (0, isInternalUrl_1.default)(href);
    return (<li className={(0, clsx_1.default)(theme_common_1.ThemeClassNames.docs.docSidebarItemLink, theme_common_1.ThemeClassNames.docs.docSidebarItemLinkLevel(level), 'menu__list-item', className)} key={label}>
      <Link_1.default className={(0, clsx_1.default)('menu__link', !isInternalLink && styles_module_css_1.default.menuExternalLink, {
            'menu__link--active': isActive,
        })} autoAddBaseUrl={autoAddBaseUrl} aria-current={isActive ? 'page' : undefined} to={href} {...(isInternalLink && {
        onClick: onItemClick ? function () { return onItemClick(item); } : undefined,
    })} {...props}>
        <LinkLabel label={label} level={level} badge={customProps === null || customProps === void 0 ? void 0 : customProps.badge}/>
        {!isInternalLink && <ExternalLink_1.default />}
      </Link_1.default>
    </li>);
}
