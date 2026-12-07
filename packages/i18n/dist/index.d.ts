import type { ErrorCode } from "@pm/contracts";
import { arDictionary } from "./dictionaries/ar";
import { frDictionary } from "./dictionaries/fr";
import { type Locale } from "./locale";
import type { I18nDictionary } from "./types";
export * from "./locale";
export * from "./types";
export * from "./format";
export { frDictionary, arDictionary };
export declare function getDictionary(locale?: Locale): I18nDictionary;
export declare function getErrorLabel(code: ErrorCode | string, locale?: Locale): string;
//# sourceMappingURL=index.d.ts.map