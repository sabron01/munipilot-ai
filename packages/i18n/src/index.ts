import type { ErrorCode } from "@pm/contracts";
import { arDictionary } from "./dictionaries/ar";
import { frDictionary } from "./dictionaries/fr";
import { DEFAULT_LOCALE, type Locale } from "./locale";
import type { I18nDictionary } from "./types";

export * from "./locale";
export * from "./types";
export * from "./format";
export { frDictionary, arDictionary };

const DICTIONARIES: Record<Locale, I18nDictionary> = {
  fr: frDictionary,
  ar: arDictionary,
};

export function getDictionary(locale: Locale = DEFAULT_LOCALE): I18nDictionary {
  return DICTIONARIES[locale] ?? frDictionary;
}

export function getErrorLabel(
  code: ErrorCode | string,
  locale: Locale = DEFAULT_LOCALE,
): string {
  const dict = getDictionary(locale);
  const translated = (dict.errors as Record<string, string | undefined>)[code];
  if (translated) {
    return translated;
  }
  const fallback = (frDictionary.errors as Record<string, string | undefined>)[
    code
  ];
  return fallback ?? frDictionary.errors.INTERNAL_ERROR;
}
