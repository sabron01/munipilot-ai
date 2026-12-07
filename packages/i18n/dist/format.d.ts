import { type Locale } from "./locale";
/**
 * Formate un montant en dinars tunisiens avec exactement 3 décimales (SP-FMT-06, UI-I7, §5.8).
 * Travaille en chaînes pour préserver la précision exacte sans flottants.
 */
export declare function formatMoneyTND(value: string | number | null | undefined, locale?: Locale): string;
/**
 * Formate une date ou un horodatage selon le fuseau Africa/Tunis (SP-FMT-07, I18N-5, UI-I7).
 */
export declare function formatDateTunis(value: string | Date | null | undefined, locale?: Locale): string;
//# sourceMappingURL=format.d.ts.map