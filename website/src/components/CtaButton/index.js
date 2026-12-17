"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = CtaButton;
var Link_1 = require("@docusaurus/Link");
var styles_module_css_1 = require("./styles.module.css");
function ArrowIcon() {
    return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </svg>);
}
/** Primary call to action, styled like the docs-integrator landing hero button. */
function CtaButton(_a) {
    var href = _a.href, children = _a.children;
    return (<Link_1.default className={styles_module_css_1.default.cta} href={href}>
      {children}
      <ArrowIcon />
    </Link_1.default>);
}
