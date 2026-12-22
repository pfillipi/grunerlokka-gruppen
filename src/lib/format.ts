import { intlLocale, type Locale } from "@/i18n/config";

const timeZone = "Europe/Oslo";

export function formatDateTime(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(intlLocale[locale], {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(new Date(iso));
}

export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(intlLocale[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(new Date(iso));
}

export function formatTime(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(intlLocale[locale], {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(new Date(iso));
}

/** Formats a timeline date ("YYYY", "YYYY-MM" or "YYYY-MM-DD") without the year. */
export function formatTimelineDay(date: string, locale: Locale) {
  const [y, m, d] = date.split("-").map(Number);
  if (!m) return "";
  const value = new Date(Date.UTC(y, m - 1, d || 1));
  return new Intl.DateTimeFormat(
    intlLocale[locale],
    d ? { day: "numeric", month: "long", timeZone: "UTC" } : { month: "long", timeZone: "UTC" },
  ).format(value);
}

/** Splits a text field into paragraphs at blank lines. */
export function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** "1920s" written the way each language says it. */
export function formatDecade(decade: number, locale: Locale) {
  switch (locale) {
    case "no":
      return `${decade}-tallet`;
    case "sv":
      return `${decade}-talet`;
    case "de":
      return `${decade}er`;
    case "ja":
    case "zh":
      return `${decade}年代`;
    case "ko":
      return `${decade}년대`;
    case "hi":
      return `${decade} का दशक`;
    case "pt":
    case "es":
      return `Década de ${decade}`;
    case "fr":
      return `Années ${decade}`;
    case "it":
      return `Anni ${decade}`;
    default:
      return `${decade}s`;
  }
}

/** "Daisaku Ikeda (1928–2023)" → "Daisaku Ikeda", also with the full-width brackets of Japanese and Chinese. */
export function personName(nameWithYears: string) {
  return nameWithYears.replace(/\s*[(（].*$/, "");
}
