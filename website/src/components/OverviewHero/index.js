"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = OverviewHero;
var react_1 = require("react");
var styles_module_css_1 = require("./styles.module.css");
var ROW = 84;
var order = { x: 50, label: 'Order 4521', source: 'SAP' };
var acme = { x: 190, label: 'Acme Corp' };
var jane = { x: 330, label: 'Jane Ortiz', source: 'Salesforce' };
var faint = [
    [20, 30],
    [92, 34],
    [290, 34],
    [362, 30],
];
var faintEdges = [
    [faint[0], [order.x, ROW]],
    [faint[1], [order.x, ROW]],
    [faint[2], [jane.x, ROW]],
    [faint[3], [jane.x, ROW]],
];
function Graph() {
    return (<svg className={styles_module_css_1.default.graph} viewBox="0 0 380 148" aria-hidden="true" focusable="false">
      {faintEdges.map(function (_a) {
            var _b = _a[0], x1 = _b[0], y1 = _b[1], _c = _a[1], x2 = _c[0], y2 = _c[1];
            return (<line key={"".concat(x1, "-").concat(y1, "-").concat(x2)} className={styles_module_css_1.default.edge} x1={x1} y1={y1} x2={x2} y2={y2}/>);
        })}
      <line className={styles_module_css_1.default.pathEdge} x1={order.x} y1={ROW} x2={jane.x} y2={ROW}/>

      <g className={styles_module_css_1.default.mergeIn}>
        <line x1={142} y1={24} x2={180} y2={72}/>
        <line x1={238} y1={24} x2={200} y2={72}/>
      </g>
      <g className={styles_module_css_1.default.recordTag}>
        <rect x={98} y={3} width={88} height={22} rx={11}/>
        <text x={142} y={18.5}>SAP</text>
      </g>
      <g className={styles_module_css_1.default.recordTag}>
        <rect x={194} y={3} width={88} height={22} rx={11}/>
        <text x={238} y={18.5}>Salesforce</text>
      </g>

      {faint.map(function (_a) {
            var x = _a[0], y = _a[1];
            return (<circle key={"".concat(x, "-").concat(y)} className={styles_module_css_1.default.faint} cx={x} cy={y} r={5}/>);
        })}

      <text className={styles_module_css_1.default.edgeLabel} x={(order.x + acme.x) / 2 - 4} y={ROW - 9}>
        for
      </text>
      <text className={styles_module_css_1.default.edgeLabel} x={(acme.x + jane.x) / 2 + 2} y={ROW - 9}>
        account manager
      </text>

      <circle className={styles_module_css_1.default.pathNode} cx={order.x} cy={ROW} r={8}/>
      <circle className={styles_module_css_1.default.pathNode} cx={jane.x} cy={ROW} r={8}/>
      <circle className={styles_module_css_1.default.mergeRing} cx={acme.x} cy={ROW} r={14}/>
      <circle className={styles_module_css_1.default.hub} cx={acme.x} cy={ROW} r={8.5}/>

      {[order, acme, jane].map(function (n) { return (<text key={n.label} className={styles_module_css_1.default.nodeLabel} x={n.x} y={ROW + 34} textAnchor="middle">
          {n.label}
        </text>); })}
      {[order, jane].map(function (n) { return (<text key={n.source} className={styles_module_css_1.default.nodeSource} x={n.x} y={ROW + 51} textAnchor="middle">
          {n.source}
        </text>); })}
    </svg>);
}
function Arrow() {
    return <span className={styles_module_css_1.default.arrow} aria-hidden="true"/>;
}
function OverviewHero() {
    return (<figure className={styles_module_css_1.default.hero} role="img" aria-label="An agent asks who to call about late order 4521. The order is in SAP and is for Acme Corp. Acme Corp appears in both SAP and Salesforce, and the engine treats them as one company. The engine follows Acme to its account manager in Salesforce, Jane Ortiz. The agent gets back the answer, Jane Ortiz, and where it came from: the Acme account in Salesforce.">
      <div className={styles_module_css_1.default.ask}>
        <div className={styles_module_css_1.default.eyebrow}>An agent asks</div>
        <div className={styles_module_css_1.default.bubble}>Who do I call about late order 4521?</div>
      </div>
      <Arrow />
      <div className={styles_module_css_1.default.engine}>
        <div className={styles_module_css_1.default.engineName}>Choreo Context Engine</div>
        <Graph />
      </div>
      <Arrow />
      <div className={styles_module_css_1.default.answer}>
        <div className={styles_module_css_1.default.eyebrow}>Answer</div>
        <div className={styles_module_css_1.default.card}>
          <div className={styles_module_css_1.default.subject}>Jane Ortiz</div>
          <div className={styles_module_css_1.default.stmt}>Acme&apos;s account manager</div>
          <div className={styles_module_css_1.default.source}>Source: the Acme account in Salesforce</div>
        </div>
      </div>
    </figure>);
}
