import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { MobileMenu } from "./MobileMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NavLink } from "./NavLink";

export function navItems(locale: Locale, t: Dictionary) {
  return [
    { href: `/${locale}/meetings`, label: t.nav.meetings },
    { href: `/${locale}/news`, label: t.nav.news },
    { href: `/${locale}/ikeda`, label: t.nav.tribute },
    { href: `/${locale}/ikeda/timeline`, label: t.nav.timeline },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];
}

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const items = navItems(locale, t);
  return (
    <header className="border-line bg-paper sticky top-0 z-40 border-b">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link
          href={`/${locale}`}
          className="flex min-w-0 items-center gap-2.5 font-serif text-base leading-tight font-semibold tracking-tight sm:text-lg"
        >
          <span
            aria-hidden
            className="bg-ink text-paper grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm"
          >
            G
          </span>
          <span>{t.siteName}</span>
        </Link>

        <nav aria-label={t.menu} className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
          <LanguageSwitcher locale={locale} label={t.language} />
        </nav>

        <MobileMenu
          items={items}
          locale={locale}
          labels={{ menu: t.menu, close: t.close, language: t.language }}
        />
      </div>
    </header>
  );
}
