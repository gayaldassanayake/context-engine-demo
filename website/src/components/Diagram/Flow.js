"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Flow;
var react_1 = require("react");
var clsx_1 = require("clsx");
var styles_module_css_1 = require("./styles.module.css");
function describe(steps, edges) {
    return steps
        .map(function (s, i) {
        var part = s.text ? "".concat(s.title, ": ").concat(s.text) : s.title;
        var edge = edges[i - 1];
        return i === 0 ? part : "then".concat(edge ? ", ".concat(edge, ",") : '', " ").concat(part);
    })
        .join('; ');
}
function Flow(_a) {
    var _b;
    var label = _a.label, steps = _a.steps, _c = _a.edges, edges = _c === void 0 ? [] : _c, _d = _a.numbered, numbered = _d === void 0 ? false : _d, _e = _a.tone, tone = _e === void 0 ? 'accent' : _e;
    var n = 0;
    var lead = ((_b = steps[0]) === null || _b === void 0 ? void 0 : _b.terminal) === true;
    var cards = steps.length - (lead ? 1 : 0);
    var cols = "".concat('minmax(0, 1fr) auto '.repeat(cards - 1), "minmax(0, 1fr)");
    return (<figure className={(0, clsx_1.default)(styles_module_css_1.default.frame, tone === 'neutral' && styles_module_css_1.default.neutral, edges.some(Boolean) && styles_module_css_1.default.hasLabels)} role="img" aria-label={"".concat(label, ". ").concat(describe(steps, edges), ".")}>
      <div className={(0, clsx_1.default)(styles_module_css_1.default.flow, lead && styles_module_css_1.default.withLead)} style={{ '--ce-cols': cols }}>
        {steps.map(function (step, i) {
            var number = !step.terminal && numbered ? ++n : undefined;
            var edge = edges[i];
            return (<react_1.default.Fragment key={step.title}>
              <div className={(0, clsx_1.default)(styles_module_css_1.default.step, step.terminal && styles_module_css_1.default.terminal, lead && i === 0 && styles_module_css_1.default.lead, !step.text && number === undefined && styles_module_css_1.default.titleOnly)}>
                {number !== undefined && <span className={styles_module_css_1.default.badge}>{String(number).padStart(2, '0')}</span>}
                <div className={styles_module_css_1.default.stepBody}>
                  <div className={styles_module_css_1.default.stepTitle}>{step.title}</div>
                  {step.text && <div className={styles_module_css_1.default.stepText}>{step.text}</div>}
                </div>
              </div>
              {i < steps.length - 1 && (<div className={(0, clsx_1.default)(styles_module_css_1.default.connector, edge && styles_module_css_1.default.labelled, lead && i === 0 && styles_module_css_1.default.leadConnector)}>
                  {edge && <span className={styles_module_css_1.default.connectorLabel}>{edge}</span>}
                  <span className={styles_module_css_1.default.arrow}/>
                </div>)}
            </react_1.default.Fragment>);
        })}
      </div>
    </figure>);
}
