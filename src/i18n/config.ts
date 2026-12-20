export const locales = [
  "no",
  "en",
  "pt",
  "es",
  "fr",
  "de",
  "it",
  "sv",
  "ja",
  "zh",
  "ko",
  "hi",
] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "no";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Language names, each written in its own language. */
export const localeNames: Record<Locale, string> = {
  no: "Norsk",
  en: "English",
  pt: "Português",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  it: "Italiano",
  sv: "Svenska",
  ja: "日本語",
  zh: "简体中文",
  ko: "한국어",
  hi: "हिन्दी",
};

/** Value for <html lang> and hreflang. Norwegian is written as bokmål. */
export const htmlLang: Record<Locale, string> = {
  no: "nb",
  en: "en",
  pt: "pt",
  es: "es",
  fr: "fr",
  de: "de",
  it: "it",
  sv: "sv",
  ja: "ja",
  zh: "zh-Hans",
  ko: "ko",
  hi: "hi",
};

/** Locale used for date formatting and Open Graph. */
export const intlLocale: Record<Locale, string> = {
  no: "nb-NO",
  en: "en-GB",
  pt: "pt-BR",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
  it: "it-IT",
  sv: "sv-SE",
  ja: "ja-JP",
  zh: "zh-CN",
  ko: "ko-KR",
  hi: "hi-IN",
};

export const ogLocale: Record<Locale, string> = {
  no: "nb_NO",
  en: "en_GB",
  pt: "pt_BR",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  it: "it_IT",
  sv: "sv_SE",
  ja: "ja_JP",
  zh: "zh_CN",
  ko: "ko_KR",
  hi: "hi_IN",
};

/** Languages whose script the share image font cannot draw; the image falls back to English. */
export const nonLatinLocales: readonly Locale[] = ["ja", "zh", "ko", "hi"];

/**
 * Picks a field from a Sanity object localised with one key per language.
 * Missing translations fall back to English, then Norwegian (Norwegian pages fall back to English).
 */
export function pick(
  value: Partial<Record<Locale, string>> | undefined | null,
  locale: Locale,
): string {
  if (!value) return "";
  return value[locale] || (locale === "no" ? value.en : value.en || value.no) || value.no || "";
}
