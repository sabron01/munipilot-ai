"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.arDictionary = exports.frDictionary = void 0;
exports.getDictionary = getDictionary;
exports.getErrorLabel = getErrorLabel;
const ar_1 = require("./dictionaries/ar");
Object.defineProperty(exports, "arDictionary", { enumerable: true, get: function () { return ar_1.arDictionary; } });
const fr_1 = require("./dictionaries/fr");
Object.defineProperty(exports, "frDictionary", { enumerable: true, get: function () { return fr_1.frDictionary; } });
const locale_1 = require("./locale");
__exportStar(require("./locale"), exports);
__exportStar(require("./types"), exports);
__exportStar(require("./format"), exports);
const DICTIONARIES = {
    fr: fr_1.frDictionary,
    ar: ar_1.arDictionary,
};
function getDictionary(locale = locale_1.DEFAULT_LOCALE) {
    return DICTIONARIES[locale] ?? fr_1.frDictionary;
}
function getErrorLabel(code, locale = locale_1.DEFAULT_LOCALE) {
    const dict = getDictionary(locale);
    const translated = dict.errors[code];
    if (translated) {
        return translated;
    }
    const fallback = fr_1.frDictionary.errors[code];
    return fallback ?? fr_1.frDictionary.errors.INTERNAL_ERROR;
}
//# sourceMappingURL=index.js.map