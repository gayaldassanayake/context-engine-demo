"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ImgWrapper;
var react_1 = require("react");
var Img_1 = require("@theme-original/MDXComponents/Img");
var AnchorContext_1 = require("./AnchorContext");
function ImgWrapper(props) {
    var insideAnchor = (0, AnchorContext_1.useInsideAnchor)();
    var src = typeof props.src === 'string'
        ? (props.src)
        : undefined;
    if (!src || insideAnchor)
        return <Img_1.default {...props}/>;
    return (<a href={src} target="_blank" rel="noopener noreferrer" className="zoomable-img-link" aria-label={props.alt ? "Open image in new tab: ".concat(props.alt) : 'Open image in new tab'}>
      <Img_1.default {...props}/>
    </a>);
}
