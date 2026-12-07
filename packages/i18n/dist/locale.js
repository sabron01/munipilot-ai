"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOCALE_COOKIE_NAME = exports.DEFAULT_LOCALE = exports.SUPPORTED_LOCALES = void 0;
exports.isLocale = isLocale;
exports.resolveLocale = resolveLocale;
exports.getDirection = getDirection;
exports.SUPPORTED_LOCALES = ["fr", "ar"];
exports.DEFAULT_LOCALE = "fr";
exports.LOCALE_COOKIE_NAME = "pm_locale";
function isLocale(value) {
    return value === "fr" || value === "ar";
}
function resolveLocale(value) {
    return isLocale(value) ? value : exports.DEFAULT_LOCALE;
}
function getDirection(locale) {
    return locale === "ar" ? "rtl" : "ltr";
}
//# sourceMappingURL=locale.js.map