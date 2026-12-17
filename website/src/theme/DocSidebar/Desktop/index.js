"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Swizzled from @docusaurus/theme-classic -- adds a collapse button overlaid on the first sidebar row (no separate
 *    title row above Content -- see `.sidebarContentWrap` in
 *    styles.module.css) + a real icon rail for the collapsed state,
 *    instead of stock Docusaurus's fully-hidden sidebar with a tiny
 *    30px re-expand sliver. This reuses Docusaurus's own `isHidden`/
 *    `onCollapse` props and the same collapse animation (see custom.css's
 *    `--doc-sidebar-hidden-width: 64px` override) -- only what gets
 *    rendered at each state differs, not how the collapse itself works.
 *    Clicking a category icon opens that section's first page (its
 *    overview, when it has one) and re-expands the sidebar on it.
 *
 * Original: node_modules/@docusaurus/theme-classic/lib/theme/DocSidebar/Desktop/index.js
 * Keep this file in sync if you bump the @docusaurus/theme-classic major version.
 */
var react_1 = require("react");
var clsx_1 = require("clsx");
var theme_common_1 = require("@docusaurus/theme-common");
var useDocusaurusContext_1 = require("@docusaurus/useDocusaurusContext");
var Logo_1 = require("@theme/Logo");
var Content_1 = require("@theme/DocSidebar/Desktop/Content");
var router_1 = require("@docusaurus/router");
var isInternalUrl_1 = require("@docusaurus/isInternalUrl");
var icons_1 = require("./icons");
var styles_module_css_1 = require("./styles.module.css");
/** Matches the top margin of the sidebar's divided top-level rows (custom.css). */
var PINNED_GAP = 8;
/** Space kept below the active sidebar link when deciding whether it stays visible. */
var ACTIVE_MARGIN = 24;
/** Unchanged frames that count as "the sidebar has stopped animating". */
var STABLE_FRAMES = 4;
/** Longest extra wait for the sidebar to stop animating before scrolling anyway. */
var MAX_SETTLE_MS = 1500;
function CollapseIcon() {
    return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5v14"/>
      <path d="M20 12H9"/>
      <path d="m13 8-4 4 4 4"/>
    </svg>);
}
function ExpandIcon() {
    return (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16"/>
    </svg>);
}
/** Same glyph as the sidebar search box's icon, at the rail icons' size
 * and stroke (17px, 1.8 -- see iconProps in icons.tsx). */
/** The first page on this site that a sidebar item leads to, in sidebar
 * order: a category's own index page if it has one, otherwise the first
 * internal page inside it. External links are skipped, so a section whose
 * first entry links off-site still opens its first real page. */
function firstInternalPage(item) {
    if (item.type === 'link')
        return (0, isInternalUrl_1.default)(item.href) ? item.href : undefined;
    if (item.type !== 'category')
        return undefined;
    if (item.href && (0, isInternalUrl_1.default)(item.href))
        return item.href;
    for (var _i = 0, _a = item.items; _i < _a.length; _i++) {
        var child = _a[_i];
        var href = firstInternalPage(child);
        if (href)
            return href;
    }
    return undefined;
}
/** Collapsed state: a 64px icon-only rail -- an expand button, a divider,
 * a search button, then one icon per top-level sidebar category. A
 * category icon opens that section's first page (firstInternalPage: the
 * category's own index page if it has one) and re-expands the sidebar; an
 * item with no internal page to open only re-expands it. The
 * search button opens the search dialog without expanding the sidebar. */
function IconRail(_a) {
    var sidebar = _a.sidebar, onExpand = _a.onExpand, onToggle = _a.onToggle, toggleRef = _a.toggleRef;
    var history = (0, router_1.useHistory)();
    var openSection = function (item) {
        var href = firstInternalPage(item);
        onExpand();
        if (href)
            history.push(href);
    };
    return (<nav className={styles_module_css_1.default.rail}>
      <button ref={toggleRef} type="button" onClick={onToggle} title="Expand navigation" aria-label="Expand navigation" className={styles_module_css_1.default.railButton}>
        <ExpandIcon />
      </button>
      <div className={styles_module_css_1.default.railDivider}/>
      {sidebar
            .filter(function (item) { return item.type !== 'html'; })
            .map(function (item, i) { return (<button key={i} type="button" onClick={function () { return openSection(item); }} title={item.label} aria-label={item.label} className={styles_module_css_1.default.railButton}>
            {(0, icons_1.railIconFor)(item.label)}
          </button>); })}
    </nav>);
}
/** Keeps the "Platform Overview" row pinned to the top of the sidebar and
 * scrolls the active top-level section up to just beneath it so its whole
 * subtree is visible -- only when the section changes (or on first load),
 * so browsing within a section never moves the scroll position. */
function usePinnedOverviewAndScroll(path, disabled) {
    var wrapRef = (0, react_1.useRef)(null);
    var lastSection = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(function () {
        var _a, _b, _c, _d, _e;
        if (disabled)
            return undefined;
        var menu = (_a = wrapRef.current) === null || _a === void 0 ? void 0 : _a.querySelector('nav.menu');
        if (!menu)
            return undefined;
        var first = menu.querySelector('ul.theme-doc-sidebar-menu > li');
        var pinned = ((_b = first === null || first === void 0 ? void 0 : first.textContent) === null || _b === void 0 ? void 0 : _b.trim()) === 'Platform Overview' ? first : null;
        if (pinned)
            pinned.dataset.pinned = 'true';
        var section = menu.querySelector('li.theme-doc-sidebar-item-category-level-1:has(.menu__link--active)');
        var key = (_d = (_c = section === null || section === void 0 ? void 0 : section.querySelector('.menu__link')) === null || _c === void 0 ? void 0 : _c.textContent) !== null && _d !== void 0 ? _d : null;
        if (!section || (((_e = lastSection.current) === null || _e === void 0 ? void 0 : _e.menu) === menu && lastSection.current.key === key))
            return undefined;
        var scrollToSection = function () {
            // The pinned row sticks below .menu's own top padding, so that padding counts too.
            var inset = pinned ? parseFloat(getComputedStyle(menu).paddingTop) + pinned.offsetHeight + PINNED_GAP : 0;
            var menuRect = menu.getBoundingClientRect();
            var delta = section.getBoundingClientRect().top - (menuRect.top + inset);
            // A long section (e.g. the connector catalog) can put the active page
            // far below its heading; never scroll it out of view -- land it in
            // the sidebar's upper third instead (the "Nesting depth" design
            // reference's own "auto-scroll" rule: the current page sits in its
            // upper third, not centered or pushed to the very top). */
            var activeLinks = section.querySelectorAll('a.menu__link--active');
            var active = activeLinks[activeLinks.length - 1];
            if (active) {
                var r = active.getBoundingClientRect();
                if (r.bottom - delta > menuRect.bottom - ACTIVE_MARGIN) {
                    delta = r.top - (menuRect.top + menu.clientHeight / 3);
                }
            }
            menu.scrollTo({ top: menu.scrollTop + delta, behavior: 'smooth' });
        };
        // Wait out the categories' expand/collapse animations so the section's
        // position and the scroll range are final. A tall section that was
        // open above this one (e.g. Develop and Test, before Deploy and Run)
        // can still be collapsing after a fixed delay, which used to leave the
        // section's top under the pinned row's strip once it finished. So after
        // the initial delay, also wait until the section stops moving (a few
        // unchanged frames), up to a cap.
        var frame = 0;
        var timer = window.setTimeout(function () {
            var started = performance.now();
            var last = '';
            var stableFrames = 0;
            var waitForStableLayout = function () {
                var r = section.getBoundingClientRect();
                var current = "".concat(r.top, "|").concat(r.height);
                stableFrames = current === last ? stableFrames + 1 : 0;
                last = current;
                if (stableFrames < STABLE_FRAMES && performance.now() - started < MAX_SETTLE_MS) {
                    frame = window.requestAnimationFrame(waitForStableLayout);
                    return;
                }
                scrollToSection();
                lastSection.current = { menu: menu, key: key };
            };
            frame = window.requestAnimationFrame(waitForStableLayout);
        }, 350);
        return function () {
            window.clearTimeout(timer);
            window.cancelAnimationFrame(frame);
        };
    }, [path, disabled]);
    return wrapRef;
}
function DocSidebarDesktop(_a) {
    var _b;
    var path = _a.path, sidebar = _a.sidebar, onCollapse = _a.onCollapse, isHidden = _a.isHidden;
    var _c = (0, theme_common_1.useThemeConfig)(), hideOnScroll = _c.navbar.hideOnScroll, hideable = _c.docs.sidebar.hideable;
    // On by default; a product with no top-level sections to scroll between
    // (e.g. the connectors site) turns it off with
    // `customFields: { sidebarScrollToSection: false }` in its docusaurus.config.ts.
    var siteConfig = (0, useDocusaurusContext_1.default)().siteConfig;
    var scrollEnabled = ((_b = siteConfig.customFields) === null || _b === void 0 ? void 0 : _b.sidebarScrollToSection) !== false;
    var wrapRef = usePinnedOverviewAndScroll(path, isHidden || !scrollEnabled);
    var toggleRef = (0, react_1.useRef)(null);
    var focusToggleOnSwap = (0, react_1.useRef)(false);
    (0, react_1.useEffect)(function () {
        var _a;
        if (!focusToggleOnSwap.current)
            return;
        focusToggleOnSwap.current = false;
        (_a = toggleRef.current) === null || _a === void 0 ? void 0 : _a.focus();
    }, [isHidden]);
    var onToggle = function () {
        focusToggleOnSwap.current = true;
        onCollapse();
    };
    if (isHidden) {
        return <IconRail sidebar={sidebar} onExpand={onCollapse} onToggle={onToggle} toggleRef={toggleRef}/>;
    }
    return (<div className={(0, clsx_1.default)(styles_module_css_1.default.sidebar, hideOnScroll && styles_module_css_1.default.sidebarWithHideableNavbar)}>
      {hideOnScroll && <Logo_1.default tabIndex={-1} className={styles_module_css_1.default.sidebarLogo}/>}
      <div ref={wrapRef} className={styles_module_css_1.default.sidebarContentWrap}>
        {hideable && (<button ref={toggleRef} type="button" onClick={onToggle} title="Collapse navigation" aria-label="Collapse navigation" className={styles_module_css_1.default.sidebarCollapseOverlay}>
            <CollapseIcon />
          </button>)}
        <Content_1.default path={path} sidebar={sidebar}/>
      </div>
    </div>);
}
exports.default = react_1.default.memo(DocSidebarDesktop);
