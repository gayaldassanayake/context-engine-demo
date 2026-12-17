"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Footer;
var Link_1 = require("@docusaurus/Link");
var useBaseUrl_1 = require("@docusaurus/useBaseUrl");
var isInternalUrl_1 = require("@docusaurus/isInternalUrl");
var useDocusaurusContext_1 = require("@docusaurus/useDocusaurusContext");
var theme_common_1 = require("@docusaurus/theme-common");
var styles_module_css_1 = require("./styles.module.css");
function ExternalIcon() {
    return (<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8"/>
    </svg>);
}
function GithubIcon() {
    return (<svg width="19" height="19" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
    </svg>);
}
function YoutubeIcon() {
    return (<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 5 12 5 12 5s-6 0-7.7.3a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9C6 19 12 19 12 19s6 0 7.7-.3a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8ZM10 15.2V8.8l5.5 3.2Z"/>
    </svg>);
}
function LinkedInIcon() {
    // viewBox isn't square (448x512) -- scaled to the same 19px height as
    // the other icons, width follows its own aspect ratio so the mark
    // doesn't stretch.
    return (<svg width="17" height="19" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
      <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/>
    </svg>);
}
function XIcon() {
    return (<svg width="19" height="19" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true">
      <path d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z"/>
    </svg>);
}
var CHOREO_LABS_SOCIAL_LINKS = [
    { label: 'YouTube', href: 'https://www.youtube.com/@choreolabs', icon: <YoutubeIcon /> },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/choreolabs', icon: <LinkedInIcon /> },
    { label: 'X', href: 'https://x.com/choreo_labs', icon: <XIcon /> },
];
function FooterLink(_a) {
    var item = _a.item;
    var label = item.label, to = item.to, href = item.href, autoAddBaseUrl = item.autoAddBaseUrl, target = item.target;
    var toUrl = (0, useBaseUrl_1.default)(to);
    return (<Link_1.default className={styles_module_css_1.default.footerColLink} {...(href ? { href: href } : { to: toUrl })} {...(autoAddBaseUrl === false && { autoAddBaseUrl: false })} {...(target && { target: target })}>
      {label}
      {href && !(0, isInternalUrl_1.default)(href) && <ExternalIcon />}
    </Link_1.default>);
}
function Footer() {
    var _a;
    var footer = (0, theme_common_1.useThemeConfig)().footer;
    var siteConfig = (0, useDocusaurusContext_1.default)().siteConfig;
    var repoUrl = (_a = siteConfig.customFields) === null || _a === void 0 ? void 0 : _a.repoUrl;
    // The footer is always dark, so it always needs the white mark.
    var logoSrc = (0, useBaseUrl_1.default)('/img/choreo-labs-mark-white.svg');
    if (!footer)
        return null;
    var links = footer.links, copyright = footer.copyright;
    return (<footer className={styles_module_css_1.default.footer}>
      <div className={styles_module_css_1.default.footerTop}>
        <div className={styles_module_css_1.default.footerBrandCol}>
          <div className={styles_module_css_1.default.footerBrand}>
            <span className={styles_module_css_1.default.footerLogoRow}>
              <img className={styles_module_css_1.default.footerLogo} src={logoSrc} alt=""/>
              <span className={styles_module_css_1.default.footerSiteTitle}>{siteConfig.title}</span>
            </span>
            <p className={styles_module_css_1.default.footerTagline}>{siteConfig.tagline}</p>
          </div>
          <div className={styles_module_css_1.default.footerSocial}>
            {__spreadArray([{ label: 'GitHub', href: repoUrl, icon: <GithubIcon /> }], CHOREO_LABS_SOCIAL_LINKS, true).map(function (_a) {
            var label = _a.label, href = _a.href, icon = _a.icon;
            return (<a key={label} className={styles_module_css_1.default.footerSocialBtn} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                {icon}
              </a>);
        })}
          </div>
        </div>

        {links && links.length > 0 && (<div className={styles_module_css_1.default.footerColsGrid}>
            {links.map(function (column, i) {
                var _a;
                return (<div className={styles_module_css_1.default.footerCol} key={i}>
                {column.title && <div className={styles_module_css_1.default.footerColTitle}>{column.title}</div>}
                {(_a = column.items) === null || _a === void 0 ? void 0 : _a.map(function (item, j) { return (<FooterLink key={j} item={item}/>); })}
              </div>);
            })}
          </div>)}
      </div>

      <div className={styles_module_css_1.default.footerBottom}>
        {copyright && <span className={styles_module_css_1.default.footerCopyright}>{copyright}</span>}
        <div className={styles_module_css_1.default.footerLegal}>
          <a className={styles_module_css_1.default.footerLegalLink} href="https://choreolabs.com/privacy-policy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          <a className={styles_module_css_1.default.footerLegalLink} href="https://choreolabs.com/terms-of-use/" target="_blank" rel="noopener noreferrer">
            Terms of Use
          </a>
        </div>
      </div>
    </footer>);
}
