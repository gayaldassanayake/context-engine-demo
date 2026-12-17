"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DocRootLayoutSidebar;
/**
 * Swizzled from @docusaurus/theme-classic. Same state machine as the
 * original (hiddenSidebarContainer / hiddenSidebar / toggleSidebar,
 * ResetOnSidebarChange) -- the only reason for this swizzle is that the
 * original's width-collapse CSS lives inside `@layer docusaurus.theme-classic`
 * in its styles.module.css. Cascade layers make unlayered normal rules win
 * over layered ones, and unlayered `!important` rules the LOSE to layered
 * `!important` (the important-vs-layer order is the reverse of normal's) --
 * so nothing in our own custom.css could override that module's collapsed
 * width to the 64px our icon rail (theme/DocSidebar/Desktop) needs, no
 * matter the selector specificity or `!important`. Authoring the
 * width-setting rules ourselves, in a stylesheet that never opts into a
 * layer, sidesteps that fight entirely.
 *
 * Also drops the original's <ExpandButton> -- our icon rail already
 * fills the whole collapsed width with clickable icons, including its
 * own expand button, so a second one stacked on top would be redundant.
 *
 * Original: node_modules/@docusaurus/theme-classic/lib/theme/DocRoot/Layout/Sidebar/index.js
 * Keep this file in sync if you bump the @docusaurus/theme-classic major version.
 *
 * Runs the sidebar through `sidebarTransform` (src/theme-local/sidebarTransform
 * -- NOT in sync-theme.yaml's SHARED_PATHS, see Root.js's RootExtras import
 * for the same pattern and MAINTENANCE.md's "Shared theme & shared
 * governance" section for why) before rendering it. Every branch keeps its
 * own copy of that file forever; most just return the sidebar unchanged. A
 * branch whose docs have their own notion of "scope the sidebar down when
 * viewing one item from a big catalog" (e.g. wso2-connectors, for its
 * Connector Catalog) implements that there instead of here, so this file
 * never needs to know what a "connector" is.
 */
var react_1 = require("react");
var clsx_1 = require("clsx");
var theme_common_1 = require("@docusaurus/theme-common");
var client_1 = require("@docusaurus/plugin-content-docs/client");
var router_1 = require("@docusaurus/router");
var useDocusaurusContext_1 = require("@docusaurus/useDocusaurusContext");
var DocSidebar_1 = require("@theme/DocSidebar");
var sidebarTransform_1 = require("@site/src/theme-local/sidebarTransform");
var styles_module_css_1 = require("./styles.module.css");
function willAnimateCollapse(aside) {
    if (!aside || aside.classList.contains(styles_module_css_1.default.docSidebarContainerHidden))
        return false;
    var style = getComputedStyle(aside);
    return style.display !== 'none' && parseFloat(style.transitionDuration) > 0;
}
function ResetOnSidebarChange(_a) {
    var _b;
    var children = _a.children;
    var sidebar = (0, client_1.useDocsSidebar)();
    return <react_1.default.Fragment key={(_b = sidebar === null || sidebar === void 0 ? void 0 : sidebar.name) !== null && _b !== void 0 ? _b : 'noSidebar'}>{children}</react_1.default.Fragment>;
}
function DocRootLayoutSidebar(_a) {
    var sidebar = _a.sidebar, hiddenSidebarContainer = _a.hiddenSidebarContainer, setHiddenSidebarContainer = _a.setHiddenSidebarContainer;
    var pathname = (0, router_1.useLocation)().pathname;
    var baseUrl = (0, useDocusaurusContext_1.default)().siteConfig.baseUrl;
    var scopedSidebar = (0, react_1.useMemo)(function () { return (0, sidebarTransform_1.default)(sidebar, pathname, baseUrl); }, [sidebar, pathname, baseUrl]);
    var _b = (0, react_1.useState)(false), hiddenSidebar = _b[0], setHiddenSidebar = _b[1];
    var asideRef = (0, react_1.useRef)(null);
    var toggleSidebar = (0, react_1.useCallback)(function () {
        if (hiddenSidebar) {
            setHiddenSidebar(false);
        }
        // onTransitionEnd won't fire when sidebar animation is disabled
        // fixes https://github.com/facebook/docusaurus/issues/8918
        if (!hiddenSidebar && (0, theme_common_1.prefersReducedMotion)()) {
            setHiddenSidebar(true);
        }
        setHiddenSidebarContainer(function (value) { return !value; });
    }, [setHiddenSidebarContainer, hiddenSidebar]);
    // Auto-collapse to the icon rail on narrower desktop widths, so the
    // sidebar doesn't eat too much of the content column before Infima's own
    // breakpoint (996px) swaps to the mobile drawer entirely. Only binds
    // within the "still desktop" range -- .docSidebarContainer itself is
    // display:none below 997px (see Infima's docSidebar.css), so this never
    // fights the mobile sidebar.
    (0, react_1.useEffect)(function () {
        var mql = window.matchMedia('(max-width: 1200px)');
        var applyForMatch = function (matches) {
            if (matches && !willAnimateCollapse(asideRef.current)) {
                setHiddenSidebar(true);
            }
            setHiddenSidebarContainer(matches);
            if (!matches) {
                setHiddenSidebar(false);
            }
        };
        applyForMatch(mql.matches);
        var listener = function (e) { return applyForMatch(e.matches); };
        mql.addEventListener('change', listener);
        return function () { return mql.removeEventListener('change', listener); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (<aside ref={asideRef} className={(0, clsx_1.default)(theme_common_1.ThemeClassNames.docs.docSidebarContainer, styles_module_css_1.default.docSidebarContainer, hiddenSidebarContainer && styles_module_css_1.default.docSidebarContainerHidden)} onTransitionEnd={function (e) {
            if (e.target !== e.currentTarget || e.propertyName !== 'flex-basis') {
                return;
            }
            if (hiddenSidebarContainer) {
                setHiddenSidebar(true);
            }
        }}>
      <ResetOnSidebarChange>
        <div className={(0, clsx_1.default)(styles_module_css_1.default.sidebarViewport, hiddenSidebar && styles_module_css_1.default.sidebarViewportHidden)}>
          <DocSidebar_1.default sidebar={scopedSidebar} path={pathname} onCollapse={toggleSidebar} isHidden={hiddenSidebar}/>
        </div>
      </ResetOnSidebarChange>
    </aside>);
}
