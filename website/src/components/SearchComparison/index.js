"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = SearchComparison;
var clsx_1 = require("clsx");
var examples = require("./examples");
var styles_module_css_1 = require("./styles.module.css");
/** Plain document search vs the context engine for one question, drawn with theme tokens. */
function SearchComparison(_a) {
    var example = _a.example;
    var _b = examples[example], eyebrow = _b.eyebrow, question = _b.question, summary = _b.summary, search = _b.search, why = _b.why, engine = _b.engine;
    return (<figure className={styles_module_css_1.default.figure} aria-describedby={"".concat(example, "-summary")}>
      <p id={"".concat(example, "-summary")} className={styles_module_css_1.default.srOnly}>
        {summary}
      </p>
      <div className={styles_module_css_1.default.eyebrow}>{eyebrow}</div>
      <div className={styles_module_css_1.default.question}>{question}</div>

      <section className={(0, clsx_1.default)(styles_module_css_1.default.panel, styles_module_css_1.default.search)}>
        <div className={styles_module_css_1.default.panelTitle}>Plain document search</div>
        <div className={styles_module_css_1.default.panelSubtitle}>{search.subtitle}</div>
        <ol className={(0, clsx_1.default)(styles_module_css_1.default.rows, styles_module_css_1.default.hitRows)}>
          {search.hits.map(function (hit, i) { return (<li key={hit.title + i} className={(0, clsx_1.default)(styles_module_css_1.default.row, styles_module_css_1.default.hit)}>
              <span className={styles_module_css_1.default.rank}>{i + 1}</span>
              <span className={(0, clsx_1.default)(styles_module_css_1.default.mark, hit.right ? styles_module_css_1.default.right : styles_module_css_1.default.wrong)}>
                <span aria-hidden="true">{hit.right ? '✓' : '✕'}</span>
                <span className="visually-hidden">{hit.right ? 'correct:' : 'wrong:'}</span>
              </span>
              <span className={styles_module_css_1.default.hitTitle}>{hit.title}</span>
              <span className={(0, clsx_1.default)(styles_module_css_1.default.note, hit.right ? styles_module_css_1.default.right : styles_module_css_1.default.wrong)}>{hit.note}</span>
            </li>); })}
        </ol>
        <div className={styles_module_css_1.default.found}>{search.found}</div>
        <div className={styles_module_css_1.default.missed}>{search.missed}</div>
      </section>

      <section className={(0, clsx_1.default)(styles_module_css_1.default.panel, styles_module_css_1.default.why)}>
        <div className={styles_module_css_1.default.whyTitle}>Why it misses</div>
        <ul className={styles_module_css_1.default.whyList}>
          {why.map(function (line) { return (<li key={line}>{line}</li>); })}
        </ul>
      </section>

      <section className={(0, clsx_1.default)(styles_module_css_1.default.panel, styles_module_css_1.default.engine)}>
        <div className={styles_module_css_1.default.panelTitle}>Context Engine</div>
        <div className={styles_module_css_1.default.panelSubtitle}>{engine.subtitle}</div>
        <ul className={(0, clsx_1.default)(styles_module_css_1.default.rows, styles_module_css_1.default.statementRows)}>
          {engine.statements.map(function (st, i) { return (<li key={i} className={(0, clsx_1.default)(styles_module_css_1.default.row, styles_module_css_1.default.statement)}>
              <span className={styles_module_css_1.default.subject}>{st.subject}</span>
              <span className={styles_module_css_1.default.relation}>→ {st.relation} →</span>
              <span className={styles_module_css_1.default.object}>{st.object}</span>
              <span className={styles_module_css_1.default.source}>{st.source}</span>
            </li>); })}
        </ul>
        <div className={styles_module_css_1.default.answer}>{engine.answer}</div>
      </section>
    </figure>);
}
