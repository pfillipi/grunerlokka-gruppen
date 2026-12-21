import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { flatNavLinks, navItems } from "./nav";

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="border-line bg-sand mt-24 border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-serif text-xl font-semibold">{t.siteName}</p>
          <p className="text-ink-soft mt-2 max-w-xs">{t.footer.about}</p>
          {contactEmail && (
            <p className="mt-4">
              <a
                className="decoration-line hover:decoration-accent underline underline-offset-4"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </a>
            </p>
          )}
        </div>
        <nav aria-label={t.menu}>
          <ul className="grid gap-2">
            <li>
              <Link className="hover:text-accent" href={`/${locale}`}>
                {t.nav.home}
              </Link>
            </li>
            {flatNavLinks(navItems(locale, t)).map((item) => (
              <li key={item.href}>
                <Link className="hover:text-accent" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-ink-soft text-sm">
          <p>{t.footer.note}</p>
          <p className="mt-3">
            <Link
              className="hover:text-accent underline underline-offset-4"
              href={`/${locale}/privacy`}
            >
              {t.nav.privacy}
            </Link>
          </p>
          <p className="mt-3">© {t.siteName}</p>
        </div>
      </div>
    </footer>
  );
}
