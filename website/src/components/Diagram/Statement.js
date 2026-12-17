"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Statement;
var react_1 = require("react");
var styles_module_css_1 = require("./styles.module.css");
function Statement(_a) {
    var subject = _a.subject, relation = _a.relation, object = _a.object;
    return (<figure className={styles_module_css_1.default.statement} role="img" aria-label={"Statement: ".concat(subject, ", ").concat(relation, ", ").concat(object)}>
      <div className={styles_module_css_1.default.stmtRow}>
        <span className={styles_module_css_1.default.stmtNode}>{subject}</span>
        <span className={styles_module_css_1.default.stmtEdge}>
          <span className={styles_module_css_1.default.stmtLabel}>{relation}</span>
          <span className={styles_module_css_1.default.stmtArrow}/>
        </span>
        <span className={styles_module_css_1.default.stmtNode}>{object}</span>
      </div>
    </figure>);
}
