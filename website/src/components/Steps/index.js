"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Steps;
var react_1 = require("react");
var clsx_1 = require("clsx");
var styles_module_css_1 = require("./styles.module.css");
/**
 * Numbered step list over a run of real markdown headings, so TOC and
 * anchors keep working. Numbers the direct `h{level}` children (default 2):
 *
 *   <Steps level={3}>
 *
 *   ### Create the project
 *   [content]
 *
 *   </Steps>
 *
 * The rail is measured from the rendered headings because step content
 * varies a lot in height.
 */
function Steps(_a) {
    var children = _a.children, _b = _a.level, level = _b === void 0 ? 2 : _b;
    var tag = "h".concat(level);
    var containerRef = (0, react_1.useRef)(null);
    var lineRef = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(function () {
        var container = containerRef.current;
        var line = lineRef.current;
        if (!container || !line)
            return undefined;
        var update = function () {
            var headings = Array.from(container.querySelectorAll(":scope > .".concat(styles_module_css_1.default.content, " > ").concat(tag)));
            if (headings.length < 2) {
                line.style.display = 'none';
                return;
            }
            line.style.display = 'block';
            var circleRadius = parseFloat(getComputedStyle(container).getPropertyValue('--steps-circle-size')) / 2;
            var first = headings[0].offsetTop + circleRadius;
            var last = headings[headings.length - 1].offsetTop + circleRadius;
            line.style.top = "".concat(first, "px");
            line.style.height = "".concat(last - first, "px");
        };
        update();
        var observer = new ResizeObserver(update);
        observer.observe(container);
        container.querySelectorAll('img').forEach(function (img) { return img.addEventListener('load', update); });
        return function () {
            observer.disconnect();
            container.querySelectorAll('img').forEach(function (img) { return img.removeEventListener('load', update); });
        };
    }, [tag]);
    return (<div ref={containerRef} className={(0, clsx_1.default)(styles_module_css_1.default.steps, level === 3 && styles_module_css_1.default.level3)}>
      <span ref={lineRef} className={styles_module_css_1.default.line} aria-hidden="true"/>
      <div className={styles_module_css_1.default.content}>{children}</div>
    </div>);
}
