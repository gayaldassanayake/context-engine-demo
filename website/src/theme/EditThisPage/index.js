"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = EditThisPage;
/**
 * Full custom swizzle (not a @theme-original wrapper). Stock EditThisPage
 * renders inline wherever DocItem/Footer places it -- the very bottom of
 * the article, alongside "Last updated" -- easy to miss below a long
 * page. Portals the SAME link (same editUrl prop, same destination,
 * Docusaurus's own computation of it entirely untouched) into
 * #wso2-edit-page-slot instead, a target rendered next to CopyPageButton
 * at the top of the article, beside the breadcrumb (see
 * theme/DocItem/Layout's docstring) -- so it's visible immediately, not
 * just after scrolling to the bottom.
 *
 * DocItem/Footer (stock, not swizzled) still calls this exactly as
 * before and still decides whether to render it at all (only when
 * editUrl exists) -- only WHERE this component's own output ends up in
 * the DOM changes, not who decides to render it or with what URL.
 *
 * The portal target may not exist yet on first render (this component
 * and the breadcrumb row mount as part of the same pass, but
 * createPortal needs a real DOM node, unavailable during SSR) -- render
 * nothing until an effect confirms the target is actually in the DOM.
 *
 * Original: node_modules/@docusaurus/theme-classic/lib/theme/EditThisPage/index.js
 * Keep this file in sync if you bump the @docusaurus/theme-classic major version.
 */
var react_1 = require("react");
var react_dom_1 = require("react-dom");
var clsx_1 = require("clsx");
var Translate_1 = require("@docusaurus/Translate");
var theme_common_1 = require("@docusaurus/theme-common");
var Link_1 = require("@docusaurus/Link");
var styles_module_css_1 = require("./styles.module.css");
function EditIcon() {
    return (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
      <path d="m15 5 4 4"/>
    </svg>);
}
function EditThisPage(_a) {
    var editUrl = _a.editUrl;
    var _b = (0, react_1.useState)(null), slot = _b[0], setSlot = _b[1];
    // The slot moves between the breadcrumb row and the top of the desktop
    // TOC column when the layout switches between mobile and desktop widths
    // (see theme/DocItem/Layout's `actionsInToc`) -- e.g. a tablet rotating.
    // Watch the DOM and follow the slot whenever it's replaced; a one-time
    // lookup leaves the link in the old, removed node, and keying off
    // useWindowSize() wasn't enough either (it can update before the layout
    // has moved the slot).
    (0, react_1.useEffect)(function () {
        var find = function () { return setSlot(document.getElementById('wso2-edit-page-slot')); };
        find();
        var observer = new MutationObserver(find);
        observer.observe(document.body, { childList: true, subtree: true });
        return function () { return observer.disconnect(); };
    }, []);
    if (!slot) {
        return null;
    }
    return (0, react_dom_1.createPortal)(
    // aria-label, not just the visible text, because .editLabel is
    // display:none below the icon-only breakpoint (styles.module.css) --
    // an accessible name still has to come from somewhere once that
    // text is gone.
    <Link_1.default to={editUrl} className={(0, clsx_1.default)(theme_common_1.ThemeClassNames.common.editThisPage, styles_module_css_1.default.editLink)} aria-label="Edit this page">
      <EditIcon />
      <span className={styles_module_css_1.default.editLabel}>
        <Translate_1.default id="theme.common.editThisPage" description="The link label to edit the current page">
          Edit this page
        </Translate_1.default>
      </span>
    </Link_1.default>, slot);
}
