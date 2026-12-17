"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = TOCWrapper;
var TOC_1 = require("@theme-original/TOC");
var CopyPageButton_1 = require("@site/src/theme/Navbar/CopyPageButton");
var styles_module_css_1 = require("./styles.module.css");
function TOCWrapper(props) {
    // Outside .tocScroll so the scrolling box doesn't clip the Copy page dropdown.
    return (<div className={styles_module_css_1.default.tocWrapper}>
      <div className={styles_module_css_1.default.tocActions}>
        <div id="wso2-edit-page-slot"/>
        <CopyPageButton_1.default />
      </div>
      <div className={styles_module_css_1.default.tocScroll}>
        <div className={styles_module_css_1.default.tocTitle}>On this page</div>
        <TOC_1.default {...props}/>
      </div>
    </div>);
}
