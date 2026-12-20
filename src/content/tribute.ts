import type { Locale } from "@/i18n/config";
import no from "./tribute/no";
import en from "./tribute/en";
import pt from "./tribute/pt";
import es from "./tribute/es";
import fr from "./tribute/fr";
import de from "./tribute/de";
import it from "./tribute/it";
import sv from "./tribute/sv";
import ja from "./tribute/ja";
import zh from "./tribute/zh";
import ko from "./tribute/ko";
import hi from "./tribute/hi";

export type Tribute = {
  subtitle: string;
  sections: { heading?: string; paragraphs: string[] }[];
};

const tributes: Record<Locale, Tribute> = { no, en, pt, es, fr, de, it, sv, ja, zh, ko, hi };

export function getTribute(locale: Locale): Tribute {
  return tributes[locale];
}
