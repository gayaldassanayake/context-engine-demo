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
exports.default = Logo;
var useBaseUrl_1 = require("@docusaurus/useBaseUrl");
var useDocusaurusContext_1 = require("@docusaurus/useDocusaurusContext");
var theme_common_1 = require("@docusaurus/theme-common");
var ThemedImage_1 = require("@theme/ThemedImage");
function LogoThemedImage(_a) {
    var logo = _a.logo, alt = _a.alt, imageClassName = _a.imageClassName;
    var sources = {
        light: (0, useBaseUrl_1.default)(logo.src),
        dark: (0, useBaseUrl_1.default)(logo.srcDark || logo.src),
    };
    var themedImage = (<ThemedImage_1.default className={logo.className} sources={sources} height={logo.height} width={logo.width} alt={alt} style={logo.style}/>);
    return imageClassName ? <div className={imageClassName}>{themedImage}</div> : themedImage;
}
function Logo(props) {
    var _a;
    var _b = (0, useDocusaurusContext_1.default)().siteConfig, title = _b.title, baseUrl = _b.baseUrl;
    var _c = (0, theme_common_1.useThemeConfig)().navbar, navbarTitle = _c.title, logo = _c.logo;
    var imageClassName = props.imageClassName, titleClassName = props.titleClassName, propsRest = __rest(props, ["imageClassName", "titleClassName"]);
    var fallbackAlt = navbarTitle ? '' : title;
    var alt = (_a = logo === null || logo === void 0 ? void 0 : logo.alt) !== null && _a !== void 0 ? _a : fallbackAlt;
    return (<a href={baseUrl} {...propsRest} {...((logo === null || logo === void 0 ? void 0 : logo.target) && { target: logo.target })}>
      {logo && <LogoThemedImage logo={logo} alt={alt} imageClassName={imageClassName}/>}
      {navbarTitle != null && <b className={titleClassName}>{navbarTitle}</b>}
    </a>);
}
