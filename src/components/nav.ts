import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getArticle } from "@/content/articles";

export type NavLinkItem = { href: string; label: string };
/** A menu entry is either a link, or a dropdown with groups of links. */
export type NavEntry =
  | (NavLinkItem & { groups?: undefined })
  | { label: string; groups: { heading?: string; links: NavLinkItem[] }[] };

export function navItems(locale: Locale, t: Dictionary): NavEntry[] {
  return [
    { href: `/${locale}/meetings`, label: t.nav.meetings },
    { href: `/${locale}/news`, label: t.nav.news },
    {
      label: t.nav.about,
      groups: [
        {
          links: [
            {
              href: `/${locale}/soka-gakkai/founding-presidents`,
              label: getArticle("founding-presidents", locale).title,
            },
          ],
        },
        {
          heading: t.nav.presidents,
          links: [
            {
              href: `/${locale}/soka-gakkai/makiguchi`,
              label: getArticle("makiguchi", locale).menuLabel,
            },
            { href: `/${locale}/soka-gakkai/toda`, label: getArticle("toda", locale).menuLabel },
            { href: `/${locale}/ikeda`, label: t.ikeda.tributeTitle },
            { href: `/${locale}/ikeda/timeline`, label: t.ikeda.timelineTitle },
          ],
        },
      ],
    },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];
}

/** Every link in the menu, in order, for the footer. */
export function flatNavLinks(entries: NavEntry[]): NavLinkItem[] {
  return entries.flatMap((e) => (e.groups ? e.groups.flatMap((g) => g.links) : [e]));
}
