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
exports.default = Graph;
var react_1 = require("react");
var clsx_1 = require("clsx");
var styles_module_css_1 = require("./styles.module.css");
var NODE_W = 160;
var LINE = 15;
var ARROW = 9;
function size(n) {
    var _a;
    var subs = n.sub ? [].concat(n.sub) : [];
    return { w: (_a = n.w) !== null && _a !== void 0 ? _a : NODE_W, h: 34 + subs.length * LINE, subs: subs };
}
function boundary(n, toward) {
    var _a = size(n), w = _a.w, h = _a.h;
    var dx = toward.x - n.x;
    var dy = toward.y - n.y;
    var s = Math.min(dx === 0 ? Infinity : w / 2 / Math.abs(dx), dy === 0 ? Infinity : h / 2 / Math.abs(dy));
    return { x: n.x + dx * s, y: n.y + dy * s };
}
function port(n, _a) {
    var side = _a[0], offset = _a[1];
    var _b = size(n), w = _b.w, h = _b.h;
    if (side === 'top' || side === 'bottom') {
        return { x: n.x + offset, y: n.y + (side === 'top' ? -h / 2 : h / 2) };
    }
    return { x: n.x + (side === 'left' ? -w / 2 : w / 2), y: n.y + offset };
}
function Chip(_a) {
    var node = _a.node;
    var subs = size(node).subs;
    return (<span className={(0, clsx_1.default)(styles_module_css_1.default.chip, node.accent && styles_module_css_1.default.chipAccent)}>
      <span className={styles_module_css_1.default.chipTitle}>{node.title}</span>
      {subs.map(function (s) { return (<span key={s} className={styles_module_css_1.default.chipSub}>
          {s}
        </span>); })}
    </span>);
}
function labelWidth(text) {
    return text.length * 6.4 + 16;
}
function EdgeView(_a) {
    var _b;
    var edge = _a.edge, byId = _a.byId;
    var a = byId.get(edge.from);
    var b = byId.get(edge.to);
    var tip = edge.in ? port(b, edge.in) : boundary(b, a);
    var start = edge.out ? port(a, edge.out) : boundary(a, edge.in ? tip : b);
    var len = Math.hypot(tip.x - start.x, tip.y - start.y);
    var ux = (tip.x - start.x) / len;
    var uy = (tip.y - start.y) / len;
    var end = { x: tip.x - ux * 3, y: tip.y - uy * 3 };
    var base = { x: end.x - ux * ARROW, y: end.y - uy * ARROW };
    var head = [
        end,
        { x: base.x - uy * 4.5, y: base.y + ux * 4.5 },
        { x: base.x + uy * 4.5, y: base.y - ux * 4.5 },
    ];
    var t = (_b = edge.at) !== null && _b !== void 0 ? _b : 0.5;
    var mid = { x: start.x + (base.x - start.x) * t, y: start.y + (base.y - start.y) * t };
    var lw = edge.label ? labelWidth(edge.label) : 0;
    return (<g className={(0, clsx_1.default)(styles_module_css_1.default.edge, edge.dashed && styles_module_css_1.default.dashed)}>
      <line x1={start.x} y1={start.y} x2={base.x} y2={base.y}/>
      <polygon points={head.map(function (p) { return "".concat(p.x, ",").concat(p.y); }).join(' ')}/>
      {edge.label && (<g className={styles_module_css_1.default.edgeLabel}>
          <rect x={mid.x - lw / 2} y={mid.y - 10} width={lw} height={20} rx={10}/>
          <text x={mid.x} y={mid.y + 0.5} dominantBaseline="middle" textAnchor="middle">
            {edge.label}
          </text>
        </g>)}
    </g>);
}
function NodeView(_a) {
    var node = _a.node;
    var _b = size(node), w = _b.w, h = _b.h, subs = _b.subs;
    var top = node.y - h / 2;
    return (<g className={(0, clsx_1.default)(styles_module_css_1.default.node, node.accent && styles_module_css_1.default.nodeAccent)}>
      <rect x={node.x - w / 2} y={top} width={w} height={h} rx={12}/>
      <text className={styles_module_css_1.default.nodeTitle} x={node.x} y={top + 22} textAnchor="middle">
        {node.title}
      </text>
      {subs.map(function (s, i) { return (<text key={s} className={styles_module_css_1.default.nodeSub} x={node.x} y={top + 22 + (i + 1) * LINE + 1} textAnchor="middle">
          {s}
        </text>); })}
    </g>);
}
function Graph(_a) {
    var label = _a.label, width = _a.width, height = _a.height, nodes = _a.nodes, edges = _a.edges;
    var byId = new Map(nodes.map(function (n) { return [n.id, n]; }));
    var grouped = new Map();
    edges.forEach(function (e) { var _a; return grouped.set(e.from, __spreadArray(__spreadArray([], ((_a = grouped.get(e.from)) !== null && _a !== void 0 ? _a : []), true), [e], false)); });
    var groups = __spreadArray([], grouped, true);
    return (<figure className={styles_module_css_1.default.frame} role="group" aria-label={label}>
      <svg className={styles_module_css_1.default.graph} viewBox={"0 0 ".concat(width, " ").concat(height)} style={{ maxWidth: width }} aria-hidden="true" focusable="false">
        {edges.map(function (e) { return (<EdgeView key={"".concat(e.from, "-").concat(e.to)} edge={e} byId={byId}/>); })}
        {nodes.map(function (n) { return (<NodeView key={n.id} node={n}/>); })}
      </svg>
      <ul className={styles_module_css_1.default.relations}>
        {groups.map(function (_a) {
            var from = _a[0], out = _a[1];
            var a = byId.get(from);
            return (<li key={from}>
              <Chip node={a}/>
              <ul>
                {out.map(function (e) {
                    var _a;
                    var b = byId.get(e.to);
                    return (<li key={e.to}>
                      <span className={(0, clsx_1.default)(styles_module_css_1.default.relation, e.dashed && styles_module_css_1.default.relationDashed)}>
                        {(_a = e.label) !== null && _a !== void 0 ? _a : <span className={styles_module_css_1.default.srOnly}>to</span>}
                        <span className={styles_module_css_1.default.relationArrow}/>
                      </span>
                      <Chip node={b}/>
                    </li>);
                })}
              </ul>
            </li>);
        })}
      </ul>
    </figure>);
}
