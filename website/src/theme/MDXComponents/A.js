"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = AWrapper;
var react_1 = require("react");
var A_1 = require("@theme-original/MDXComponents/A");
var AnchorContext_1 = require("./AnchorContext");
/**
 * A markdown link written as `pathname:///<root-relative path>` (the form
 * plugins/crossProductLinks.js emits for `product://` links) points at a
 * SIBLING site's real URL, so it must not get this site's baseUrl
 * prepended -- stock Link prepends it to every href starting with `/`,
 * which turns `/integration-platform/docs/integrator/x` into
 * `/integration-platform/docs/connectors/integration-platform/docs/integrator/x`.
 * Passing autoAddBaseUrl={false} is the same opt-out the navbar items
 * use. No doc relies on the stock behavior (nothing in docs/ links with
 * `pathname://` at all).
 */
function AWrapper(props) {
    var isRootRelativeSiteLink = typeof props.href === 'string' && props.href.startsWith('pathname://');
    return (<AnchorContext_1.InsideAnchorContext.Provider value={true}>
      <A_1.default {...props} {...(isRootRelativeSiteLink && { autoAddBaseUrl: false })}/>
    </AnchorContext_1.InsideAnchorContext.Provider>);
}
