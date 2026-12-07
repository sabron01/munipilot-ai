/**
 * Expressions régulières et constantes de format partagées (§11.1, SP-FMT-06..09).
 */

/** Montant décimal à exactement 3 décimales sans séparateur de milliers (ex: "1250000.000"). */
export const MONEY_REGEX = /^\d+\.\d{3}$/;

/** Date ISO calendaire AAAA-MM-JJ. */
export const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/** Code projet normalisé PM-AAAA-NNNN. */
export const PROJECT_CODE_REGEX = /^PM-\d{4}-\d{4}$/;

/** Référence de lot de réaffectation REA-AAAA-XXXXXXXX. */
export const REALLOCATION_REFERENCE_REGEX = /^REA-\d{4}-[0-9A-F]{8}$/;

export type DtoMoney = string;
export type DtoDate = string;

export function isDtoMoney(value: unknown): value is DtoMoney {
  return typeof value === "string" && MONEY_REGEX.test(value);
}

export function isDtoDate(value: unknown): value is DtoDate {
  if (typeof value !== "string" || !DATE_REGEX.test(value)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = value.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

export function isProjectCode(value: unknown): value is string {
  return typeof value === "string" && PROJECT_CODE_REGEX.test(value);
}

export function isReallocationReference(value: unknown): value is string {
  return typeof value === "string" && REALLOCATION_REFERENCE_REGEX.test(value);
}
