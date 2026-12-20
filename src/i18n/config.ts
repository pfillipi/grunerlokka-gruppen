export const locales = ["no", "en", "pt", "ja", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "no";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Language names, each written in its own language. */
export const localeNames: Record<Locale, string> = {
  no: "Norsk",
  en: "English",
  pt: "Português",
  ja: "日本語",
  es: "Español",
};

/** Value for <html lang> and hreflang. Norwegian is written as bokmål. */
export const htmlLang: Record<Locale, string> = {
  no: "nb",
  en: "en",
  pt: "pt",
  ja: "ja",
  es: "es",
};

/** Locale used for date formatting and Open Graph. */
export const intlLocale: Record<Locale, string> = {
  no: "nb-NO",
  en: "en-GB",
  pt: "pt-BR",
  ja: "ja-JP",
  es: "es-ES",
};

export const ogLocale: Record<Locale, string> = {
  no: "nb_NO",
  en: "en_GB",
  pt: "pt_BR",
  ja: "ja_JP",
  es: "es_ES",
};

/** Picks a field from a Sanity object localised as { no, en, pt, ja, es }, falling back to Norwegian, then English. */
export function pick(
  value: Partial<Record<Locale, string>> | undefined | null,
  locale: Locale,
): string {
  if (!value) return "";
  return value[locale] || value.no || value.en || "";
}
