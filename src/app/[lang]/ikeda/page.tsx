import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, htmlLang } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getTribute } from "@/content/tribute";
import { pageMetadata, siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]/ikeda">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/ikeda",
    title: t.ikeda.tributeTitle,
    description: t.ikeda.tributeDescription,
    siteName: t.siteName,
    type: "article",
  });
}

export default async function TributePage({ params }: PageProps<"/[lang]/ikeda">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const tribute = getTribute(lang);
  const [lead, ...sections] = tribute.sections;

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: t.ikeda.tributeTitle,
          description: t.ikeda.tributeDescription,
          inLanguage: htmlLang[lang],
          mainEntityOfPage: `${siteUrl}/${lang}/ikeda`,
          author: { "@type": "Organization", name: t.siteName },
          about: {
            "@type": "Person",
            name: "Daisaku Ikeda",
            birthDate: "1928-01-02",
            deathDate: "2023-11-15",
            birthPlace: { "@type": "Place", name: "Tokyo, Japan" },
            jobTitle: "President of the Soka Gakkai International",
            spouse: { "@type": "Person", name: "Kaneko Ikeda" },
            sameAs: [
              "https://www.daisakuikeda.org/",
              "https://en.wikipedia.org/wiki/Daisaku_Ikeda",
            ],
          },
        }}
      />

      <header className="border-line bg-sand border-b">
        <div className="mx-auto max-w-3xl px-5 pt-14 pb-12 sm:pt-20">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase">
            {t.nav.ikeda}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold text-balance sm:text-6xl">
            {t.ikeda.tributeTitle}
          </h1>
          <p className="text-ink-soft mt-5 text-lg italic">{tribute.subtitle}</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 pt-12">
        <div className="prose-text">
          {lead.paragraphs.map((p, i) => (
            <p key={i} className="font-serif text-xl leading-relaxed sm:text-2xl">
              {p}
            </p>
          ))}
        </div>

        {sections.map((section, i) => (
          <section key={i} className="mt-12">
            {section.heading && (
              <h2 className="font-serif text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
            )}
            <div className="prose-text mt-4">
              {section.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>
          </section>
        ))}

        <div className="bg-deep text-on-deep mt-14 rounded-2xl p-8">
          <p className="font-serif text-2xl">{t.ikeda.timelineTitle}</p>
          <p className="text-on-deep/80 mt-2">{t.ikeda.timelineIntro}</p>
          <Link
            href={`/${lang}/ikeda/timeline`}
            className="bg-on-deep text-deep hover:bg-gold mt-6 inline-block rounded-full px-6 py-3 font-medium"
          >
            {t.ikeda.toTimeline} →
          </Link>
        </div>
      </div>
    </article>
  );
}
