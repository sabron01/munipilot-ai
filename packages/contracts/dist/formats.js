"use strict";
/**
 * Expressions régulières et constantes de format partagées (§11.1, SP-FMT-06..09).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.REALLOCATION_REFERENCE_REGEX = exports.PROJECT_CODE_REGEX = exports.DATE_REGEX = exports.MONEY_REGEX = void 0;
exports.isDtoMoney = isDtoMoney;
exports.isDtoDate = isDtoDate;
exports.isProjectCode = isProjectCode;
exports.isReallocationReference = isReallocationReference;
/** Montant décimal à exactement 3 décimales sans séparateur de milliers (ex: "1250000.000"). */
exports.MONEY_REGEX = /^\d+\.\d{3}$/;
/** Date ISO calendaire AAAA-MM-JJ. */
exports.DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
/** Code projet normalisé PM-AAAA-NNNN. */
exports.PROJECT_CODE_REGEX = /^PM-\d{4}-\d{4}$/;
/** Référence de lot de réaffectation REA-AAAA-XXXXXXXX. */
exports.REALLOCATION_REFERENCE_REGEX = /^REA-\d{4}-[0-9A-F]{8}$/;
function isDtoMoney(value) {
    return typeof value === "string" && exports.MONEY_REGEX.test(value);
}
function isDtoDate(value) {
    if (typeof value !== "string" || !exports.DATE_REGEX.test(value)) {
        return false;
    }
    const [yearStr, monthStr, dayStr] = value.split("-");
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);
    const parsed = new Date(Date.UTC(year, month - 1, day));
    return (parsed.getUTCFullYear() === year &&
        parsed.getUTCMonth() === month - 1 &&
        parsed.getUTCDate() === day);
}
function isProjectCode(value) {
    return typeof value === "string" && exports.PROJECT_CODE_REGEX.test(value);
}
function isReallocationReference(value) {
    return typeof value === "string" && exports.REALLOCATION_REFERENCE_REGEX.test(value);
}
//# sourceMappingURL=formats.js.map