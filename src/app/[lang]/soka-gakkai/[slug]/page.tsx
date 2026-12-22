import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, htmlLang, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { articleInfo, articleSlugs, getArticle, isArticleSlug } from "@/content/articles";
import { personName } from "@/lib/format";
import { pageMetadata, siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { PresidentPhoto, presidentPhotos } from "@/components/PresidentPhoto";
import { ExternalLink } from "@/components/ExternalLink";

export function generateStaticParams() {
  return locales.flatMap((lang) => articleSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/soka-gakkai/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isArticleSlug(slug)) return {};
  const t = getDictionary(lang);
  const article = getArticle(slug, lang);
  return pageMetadata({
    locale: lang,
    path: `/soka-gakkai/${slug}`,
    title: article.title,
    description: article.description,
    siteName: t.siteName,
    type: "article",
  });
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/soka-gakkai/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isArticleSlug(slug)) notFound();
  const t = getDictionary(lang);
  const article = getArticle(slug, lang);
  const info = articleInfo[slug];

  // The three presidents, for the links at the bottom of each page.
  const presidents = [
    {
      id: "makiguchi",
      href: `/${lang}/soka-gakkai/makiguchi`,
      label: getArticle("makiguchi", lang).menuLabel,
    },
    { id: "toda", href: `/${lang}/soka-gakkai/toda`, label: getArticle("toda", lang).menuLabel },
    { id: "ikeda", href: `/${lang}/ikeda`, label: personName(t.home.ikedaTitle) },
  ] as const;

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          ...(slug !== "founding-presidents" && {
            image: `${siteUrl}${presidentPhotos[slug].src.src}`,
          }),
          inLanguage: htmlLang[lang],
          mainEntityOfPage: `${siteUrl}/${lang}/soka-gakkai/${slug}`,
          author: { "@type": "Organization", name: t.siteName },
          isBasedOn: info.source,
          ...(info.person
            ? {
                about: {
                  "@type": "Person",
                  name: info.person.name,
                  birthDate: info.person.birthDate,
                  deathDate: info.person.deathDate,
                  birthPlace: { "@type": "Place", name: info.person.birthPlace },
                  sameAs: [info.person.wiki],
                },
              }
            : { about: { "@type": "Organization", name: "Soka Gakkai" } }),
        }}
      />

      <header className="border-line bg-sand border-b">
        <div className="mx-auto flex max-w-3xl flex-col gap-8 px-5 pt-14 pb-12 sm:flex-row-reverse sm:items-center sm:justify-between sm:pt-20">
          {slug !== "founding-presidents" && (
            <PresidentPhoto
              president={slug}
              name={article.menuLabel}
              preload
              className="w-40 shrink-0 sm:w-52"
            />
          )}
          <div>
            <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase">
              {slug === "founding-presidents" ? t.nav.about : t.nav.presidents}
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold text-balance sm:text-6xl">
              {article.title}
            </h1>
            <p className="text-ink-soft mt-5 text-lg italic">{article.description}</p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 pt-12">
        {article.sections.map((section, i) => (
          <section key={i} className={i ? "mt-12" : ""}>
            {section.heading && (
              <h2 className="font-serif text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
            )}
            <div className={`prose-text ${section.heading ? "mt-4" : ""}`}>
              {section.paragraphs.map((p, j) =>
                !i && !section.heading ? (
                  <p key={j} className="font-serif text-xl leading-relaxed sm:text-2xl">
                    {p}
                  </p>
                ) : (
                  <p key={j}>{p}</p>
                ),
              )}
            </div>
            {slug === "founding-presidents" && i === 0 && (
              <ul className="mt-10 grid grid-cols-3 gap-3 sm:gap-6">
                {presidents.map((p) => (
                  <li key={p.id}>
                    <Link href={p.href} className="group block text-center">
                      <PresidentPhoto
                        president={p.id}
                        name=""
                        className="mx-auto w-full max-w-52"
                      />
                      <span className="group-hover:text-accent mt-3 block text-sm font-medium sm:text-base">
                        {p.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <nav aria-labelledby="presidents" className="bg-deep text-on-deep mt-14 rounded-2xl p-8">
          <p id="presidents" className="font-serif text-2xl">
            {t.nav.presidents}
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {presidents.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  aria-current={p.href === `/${lang}/soka-gakkai/${slug}` ? "page" : undefined}
                  className="border-on-deep/30 hover:bg-on-deep/10 aria-[current=page]:bg-on-deep aria-[current=page]:text-deep block rounded-xl border px-4 py-3 font-medium"
                >
                  {p.label} →
                </Link>
              </li>
            ))}
          </ul>
          {slug !== "founding-presidents" && (
            <Link
              href={`/${lang}/soka-gakkai/founding-presidents`}
              className="text-on-deep/80 hover:text-on-deep mt-5 inline-block underline underline-offset-4"
            >
              {getArticle("founding-presidents", lang).title} →
            </Link>
          )}
        </nav>

        <p className="text-ink-soft mt-8 text-sm">
          {t.sokaGakkai.source}{" "}
          <ExternalLink
            href={info.source}
            title={article.title}
            text={t.links.sokaGlobal}
            site="sokaglobal.org"
            newTab={t.links.newTab}
          >
            sokaglobal.org
          </ExternalLink>
        </p>
      </div>
    </article>
  );
}
