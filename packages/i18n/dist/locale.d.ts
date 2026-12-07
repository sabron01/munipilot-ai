export declare const SUPPORTED_LOCALES: readonly ["fr", "ar"];
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export declare const DEFAULT_LOCALE: Locale;
export declare const LOCALE_COOKIE_NAME = "pm_locale";
export declare function isLocale(value: unknown): value is Locale;
export declare function resolveLocale(value: unknown): Locale;
export declare function getDirection(locale: Locale): "ltr" | "rtl";
//# sourceMappingURL=locale.d.ts.map