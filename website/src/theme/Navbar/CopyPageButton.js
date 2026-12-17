"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = CopyPageButton;
var client_1 = require("@docusaurus/plugin-content-docs/client");
var useBaseUrl_1 = require("@docusaurus/useBaseUrl");
var MarkdownButton_1 = require("@site/src/theme/DocBreadcrumbs/MarkdownButton");
/**
 * Renders at the top of the article, beside the breadcrumb (see
 * theme/DocItem/Layout) -- kept in this file (not moved there, and not
 * rewritten to use useDoc(), which IS available at that call site) only
 * because `activeDoc` from useActiveDocContext is the same safe,
 * path-matched lookup already used elsewhere in the chrome (e.g.
 * SidebarProductHeader's VersionPill): `undefined` (not a throw) on a
 * non-doc page, since it only depends on global plugin data, not a
 * route-scoped provider. One fewer thing to get wrong by having two
 * different ways to ask "is there an active doc" in the codebase.
 */
function CopyPageButton() {
    var activeDoc = (0, client_1.useActiveDocContext)(undefined).activeDoc;
    var docsBaseUrl = (0, useBaseUrl_1.default)('/docs');
    if (!activeDoc)
        return null;
    return <MarkdownButton_1.default markdownUrl={"".concat(docsBaseUrl, "/").concat(activeDoc.id, ".md")}/>;
}
