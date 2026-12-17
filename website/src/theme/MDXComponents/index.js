"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
var MDXComponents_1 = require("@theme-original/MDXComponents");
var PaletteIcon_1 = require("@site/src/components/PaletteIcon");
var PaletteCard_1 = require("@site/src/components/PaletteCard");
var Steps_1 = require("@site/src/components/Steps");
var CtaButton_1 = require("@site/src/components/CtaButton");
exports.default = __assign(__assign({}, MDXComponents_1.default), { PaletteIcon: PaletteIcon_1.default, PaletteGrid: PaletteCard_1.PaletteGrid, PaletteCard: PaletteCard_1.PaletteCard, PaletteChip: PaletteCard_1.PaletteChip, Steps: Steps_1.default, CtaButton: CtaButton_1.default });
