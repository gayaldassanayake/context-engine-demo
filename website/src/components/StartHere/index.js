"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = StartHere;
var Link_1 = require("@docusaurus/Link");
var styles_module_css_1 = require("./styles.module.css");
function StartHere(_a) {
    var items = _a.items;
    return (<nav className={styles_module_css_1.default.wrap} aria-label="Where to start">
      <ul className={styles_module_css_1.default.cards}>
        {items.map(function (item) { return (<li key={item.title}>
            <Link_1.default className={styles_module_css_1.default.card} to={item.to}>
              <span className={styles_module_css_1.default.title}>
                {item.title}
                <svg className={styles_module_css_1.default.arrow} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M5 12h14M13 6l6 6-6 6"/>
                </svg>
              </span>
              <span className={styles_module_css_1.default.text}>{item.text}</span>
            </Link_1.default>
          </li>); })}
      </ul>
    </nav>);
}
