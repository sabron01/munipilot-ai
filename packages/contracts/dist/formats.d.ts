/**
 * Expressions régulières et constantes de format partagées (§11.1, SP-FMT-06..09).
 */
/** Montant décimal à exactement 3 décimales sans séparateur de milliers (ex: "1250000.000"). */
export declare const MONEY_REGEX: RegExp;
/** Date ISO calendaire AAAA-MM-JJ. */
export declare const DATE_REGEX: RegExp;
/** Code projet normalisé PM-AAAA-NNNN. */
export declare const PROJECT_CODE_REGEX: RegExp;
/** Référence de lot de réaffectation REA-AAAA-XXXXXXXX. */
export declare const REALLOCATION_REFERENCE_REGEX: RegExp;
export type DtoMoney = string;
export type DtoDate = string;
export declare function isDtoMoney(value: unknown): value is DtoMoney;
export declare function isDtoDate(value: unknown): value is DtoDate;
export declare function isProjectCode(value: unknown): value is string;
export declare function isReallocationReference(value: unknown): value is string;
//# sourceMappingURL=formats.d.ts.map