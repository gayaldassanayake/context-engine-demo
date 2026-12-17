"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useInsideAnchor = exports.InsideAnchorContext = void 0;
var react_1 = require("react");
exports.InsideAnchorContext = (0, react_1.createContext)(false);
var useInsideAnchor = function () { return (0, react_1.useContext)(exports.InsideAnchorContext); };
exports.useInsideAnchor = useInsideAnchor;
