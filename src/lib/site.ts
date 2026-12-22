import type { Metadata } from "next";
import { defaultLocale, htmlLang, locales, ogLocale, type Locale } from "@/i18n/config";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

/** Paths of the static pages, without the locale prefix. */
export const staticPaths = [
  "",
  "/meetings",
  "/news",
  "/ikeda",
  "/ikeda/timeline",
  "/soka-gakkai/founding-presidents",
  "/soka-gakkai/makiguchi",
  "/soka-gakkai/toda",
  "/contact",
  "/privacy",
] as const;

export function localePath(locale: Locale, path = "") {
  return `/${locale}${path}`;
}

/** Canonical URL and hreflang alternates for a path that exists in every language. */
export function alternates(locale: Locale, path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[htmlLang[l]] = `${siteUrl}${localePath(l, path)}`;
  languages["x-default"] = `${siteUrl}${localePath(defaultLocale, path)}`;
  return { canonical: `${siteUrl}${localePath(locale, path)}`, languages };
}

/** Standard page metadata: title, description, canonical, hreflang, Open Graph and Twitter card. */
export function pageMetadata(opts: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  siteName: string;
  type?: "website" | "article";
}): Metadata {
  const { locale, path = "", title, description, siteName, type = "website" } = opts;
  return {
    title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type,
      title,
      description,
      siteName,
      url: `${siteUrl}${localePath(locale, path)}`,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/${locale}/opengraph-image`],
    },
  };
}
