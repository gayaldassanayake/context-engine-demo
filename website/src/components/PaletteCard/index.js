"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaletteGrid = PaletteGrid;
exports.PaletteCard = PaletteCard;
exports.PaletteChip = PaletteChip;
var react_1 = require("react");
var Link_1 = require("@docusaurus/Link");
var isInternalUrl_1 = require("@docusaurus/isInternalUrl");
var PaletteIcon_1 = require("@site/src/components/PaletteIcon");
/**
 * The .palette-card component (see "PALETTE CARDS" in src/css/custom.css)
 * as MDX-friendly building blocks.
 *
 * PaletteCard deliberately does NOT take a `title`/`description` prop --
 * write the heading and description as literal children instead, since
 * a heading passed as a JSX prop (e.g. `title="Views"`) can never appear
 * in Docusaurus's "On this page" TOC (that scan can't see inside a
 * custom component's props). Even as literal children, headings inside
 * a custom component are NOT reliably picked up by the TOC either --
 * so on a page where the "On this page" panel matters, don't rely on
 * these cards appearing there. For a landing/hub page where the cards
 * ARE the navigation, set `hide_table_of_contents: true` in that page's
 * frontmatter instead of fighting it.
 *
 *   <PaletteCard icon="connections">
 *     <h4 class="palette-card-title">Connections</h4>
 *     <p class="palette-card-desc">...</p>
 *     <div class="palette-chip-row">
 *       <PaletteChip href="...">Connection</PaletteChip>
 *     </div>
 *   </PaletteCard>
 */
function PaletteGrid(_a) {
    var children = _a.children, cols = _a.cols;
    return (<div className={cols ? 'palette-grid palette-grid--fixed-cols' : 'palette-grid'} style={cols ? { '--palette-grid-cols': cols } : undefined}>
      {children}
    </div>);
}
function PaletteCard(_a) {
    var icon = _a.icon, href = _a.href, highlight = _a.highlight, standalone = _a.standalone, children = _a.children;
    var content = (<>
      <PaletteIcon_1.default name={icon}/>
      {children}
    </>);
    var className = ['palette-card', highlight && 'palette-card--highlight', standalone && 'palette-card--standalone']
        .filter(Boolean)
        .join(' ');
    if (href) {
        // A `pathname://` href (what crossProductLinks.js rewrites a `product://`
        // link to -- see that plugin's own comment) is a real site-relative path
        // to a SIBLING product's separate build, not a foreign URL -- but
        // `isInternalUrl`'s generic `hasProtocol` check flags its `pathname:`
        // prefix as one anyway. Without this, such a link fell into the
        // external branch below: a plain, un-prefixed `<a href="pathname://...">`
        // that's both missing this site's baseUrl AND literally has the
        // `pathname://` marker still in it -- a dead link either way. `Link`
        // itself already knows how to unwrap `pathname://` into a real `<a>`
        // with no client-side routing (the same escape hatch the navbar and
        // MDXComponents/A use), so route it there instead, same as any other
        // internal href.
        var isCrossProductLink = href.startsWith('pathname://');
        var external_1 = !(0, isInternalUrl_1.default)(href) && !isCrossProductLink;
        // Internal hrefs MUST go through Link -- a plain <a href="/manage/..."> is
        // un-prefixed and only ever "worked" by accident while this site's own
        // baseUrl was "/"; now that it's "/integration-platform/docs/saas/" (and
        // "/integrator/" on the sibling branch these same shared-slug pages are
        // synced to), a raw <a> does a full-page nav straight to the un-prefixed
        // path and 404s. Link/useBaseUrl resolves against whatever baseUrl this
        // build actually has, so the exact same href is correct on every branch
        // with zero per-page changes. External hrefs keep the plain <a>, since
        // Link is for same-site client-side routing only.
        if (!external_1) {
            return (<Link_1.default className={className} to={href} {...(isCrossProductLink && { autoAddBaseUrl: false })}>
          {content}
        </Link_1.default>);
        }
        return (<a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>);
    }
    return <div className={className}>{content}</div>;
}
function PaletteChip(_a) {
    var href = _a.href, children = _a.children;
    // Same internal-vs-external split as PaletteCard above, and for the same
    // reason -- see that block's comment, including the `pathname://`
    // cross-product carve-out.
    var isCrossProductLink = href.startsWith('pathname://');
    if (!(0, isInternalUrl_1.default)(href) && !isCrossProductLink) {
        return (<a className="palette-chip" href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>);
    }
    return (<Link_1.default className="palette-chip" to={href} {...(isCrossProductLink && { autoAddBaseUrl: false })}>
      {children}
    </Link_1.default>);
}
