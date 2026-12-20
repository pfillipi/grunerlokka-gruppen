import type { Locale } from "./config";
import type { Dictionary } from "./locales/no";
import no from "./locales/no";
import en from "./locales/en";
import pt from "./locales/pt";
import es from "./locales/es";
import fr from "./locales/fr";
import de from "./locales/de";
import it from "./locales/it";
import sv from "./locales/sv";
import ja from "./locales/ja";
import zh from "./locales/zh";
import ko from "./locales/ko";
import hi from "./locales/hi";

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { no, en, pt, es, fr, de, it, sv, ja, zh, ko, hi };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
