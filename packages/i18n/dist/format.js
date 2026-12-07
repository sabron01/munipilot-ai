"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatMoneyTND = formatMoneyTND;
exports.formatDateTunis = formatDateTunis;
const locale_1 = require("./locale");
const TUNIS_TIMEZONE = "Africa/Tunis";
const DECIMAL_INPUT_REGEX = /^(-)?(\d+)(?:\.(\d+))?$/;
/**
 * Formate un montant en dinars tunisiens avec exactement 3 décimales (SP-FMT-06, UI-I7, §5.8).
 * Travaille en chaînes pour préserver la précision exacte sans flottants.
 */
function formatMoneyTND(value, locale = locale_1.DEFAULT_LOCALE) {
    if (value === null || value === undefined || value === "") {
        return locale === "ar" ? "0,000 د.ت" : "0,000 DT";
    }
    const raw = typeof value === "number" ? value.toFixed(3) : value.trim();
    const match = DECIMAL_INPUT_REGEX.exec(raw);
    if (!match) {
        return String(value);
    }
    const sign = match[1] ?? "";
    const intPartRaw = match[2] ?? "0";
    const fracRaw = match[3] ?? "";
    const intNormalized = intPartRaw.replace(/^0+(?=\d)/, "");
    const intGrouped = intNormalized.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    const fracThree = fracRaw.padEnd(3, "0").slice(0, 3);
    const unit = locale === "ar" ? "د.ت" : "DT";
    return `${sign}${intGrouped},${fracThree} ${unit}`;
}
/**
 * Formate une date ou un horodatage selon le fuseau Africa/Tunis (SP-FMT-07, I18N-5, UI-I7).
 */
function formatDateTunis(value, locale = locale_1.DEFAULT_LOCALE) {
    if (value === null || value === undefined || value === "") {
        return "—";
    }
    let dateObj;
    if (value instanceof Date) {
        dateObj = value;
    }
    else {
        const trimmed = value.trim();
        if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
            // Midi UTC évite tout décalage de jour lors de la conversion en Africa/Tunis.
            dateObj = new Date(`${trimmed}T12:00:00.000Z`);
        }
        else {
            dateObj = new Date(trimmed);
        }
    }
    if (Number.isNaN(dateObj.getTime())) {
        return String(value);
    }
    const intlLocale = locale === "ar" ? "ar-TN" : "fr-TN";
    return new Intl.DateTimeFormat(intlLocale, {
        timeZone: TUNIS_TIMEZONE,
        day: "numeric",
        month: "short",
        year: "numeric",
    }).format(dateObj);
}
//# sourceMappingURL=format.js.map