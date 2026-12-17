"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DocItemLayout;
/**
 * Swizzled from @docusaurus/theme-classic. `<DocBreadcrumbs />` sits in a
 * row (.topRow) that also carries "Edit this page" and "Copy page" when the
 * desktop "On this page" column isn't shown; otherwise theme/TOC renders
 * them. The swizzled EditThisPage portals its link into
 * `#wso2-edit-page-slot`.
 *
 * Original: node_modules/@docusaurus/theme-classic/lib/theme/DocItem/Layout/index.js
 */
var react_1 = require("react");
var clsx_1 = require("clsx");
var theme_common_1 = require("@docusaurus/theme-common");
var client_1 = require("@docusaurus/plugin-content-docs/client");
var Paginator_1 = require("@theme/DocItem/Paginator");
var DocVersionBanner_1 = require("@theme/DocVersionBanner");
var DocVersionBadge_1 = require("@theme/DocVersionBadge");
var Footer_1 = require("@theme/DocItem/Footer");
var Mobile_1 = require("@theme/DocItem/TOC/Mobile");
var Desktop_1 = require("@theme/DocItem/TOC/Desktop");
var Content_1 = require("@theme/DocItem/Content");
var DocBreadcrumbs_1 = require("@theme/DocBreadcrumbs");
var ContentVisibility_1 = require("@theme/ContentVisibility");
var CopyPageButton_1 = require("@site/src/theme/Navbar/CopyPageButton");
var styles_module_css_1 = require("./styles.module.css");
function useDocTOC() {
    var _a = (0, client_1.useDoc)(), frontMatter = _a.frontMatter, toc = _a.toc;
    var windowSize = (0, theme_common_1.useWindowSize)();
    var hidden = frontMatter.hide_table_of_contents;
    var canRender = !hidden && toc.length > 0;
    var mobile = canRender ? <Mobile_1.default /> : undefined;
    var desktop = canRender && (windowSize === 'desktop' || windowSize === 'ssr') ? <Desktop_1.default /> : undefined;
    return { hidden: hidden, mobile: mobile, desktop: desktop };
}
function DocItemLayout(_a) {
    var children = _a.children;
    var docTOC = useDocTOC();
    var _b = (0, client_1.useDoc)(), metadata = _b.metadata, frontMatter = _b.frontMatter;
    var isWideLayout = Boolean(frontMatter.wide_layout);
    var actionsInToc = Boolean(docTOC.desktop);
    return (<div className="row">
      <div className={(0, clsx_1.default)('col', !docTOC.hidden && styles_module_css_1.default.docItemCol)}>
        <ContentVisibility_1.default metadata={metadata}/>
        <DocVersionBanner_1.default />
        <div className={styles_module_css_1.default.docItemContainer}>
          <article className={(0, clsx_1.default)(isWideLayout ? styles_module_css_1.default.articleWide : styles_module_css_1.default.articleCentered)}>
            <div className={styles_module_css_1.default.topRow}>
              <DocBreadcrumbs_1.default />
              {!actionsInToc && (<div className={styles_module_css_1.default.topRowActions}>
                  <div id="wso2-edit-page-slot"/>
                  <CopyPageButton_1.default />
                </div>)}
            </div>
            <div className={styles_module_css_1.default.versionRow}>
              <DocVersionBadge_1.default />
            </div>
            {docTOC.mobile}
            <Content_1.default>{children}</Content_1.default>
            <Footer_1.default />
          </article>
          <Paginator_1.default />
        </div>
      </div>
      {docTOC.desktop && <div className={(0, clsx_1.default)('col', styles_module_css_1.default.tocCol)}>{docTOC.desktop}</div>}
    </div>);
}
