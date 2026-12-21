import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, htmlLang, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getPosts, getUpcomingMeetings } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata, siteUrl } from "@/lib/site";
import { MeetingCard } from "@/components/MeetingCard";
import { JsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    ...pageMetadata({
      locale: lang,
      title: `${t.siteName} – ${t.siteTagline}`,
      description: t.siteDescription,
      siteName: t.siteName,
    }),
    title: { absolute: `${t.siteName} – ${t.siteTagline}` },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const [meetings, posts] = await Promise.all([getUpcomingMeetings(3), getPosts(3)]);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${siteUrl}/#organization`,
            name: t.siteName,
            url: `${siteUrl}/${lang}`,
            description: t.siteDescription,
            areaServed: { "@type": "Place", name: "Grünerløkka, Oslo" },
            parentOrganization: {
              "@type": "Organization",
              name: "SGI-Norge (Soka Gakkai International Norway)",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Christian Krohgs gate 34",
                addressLocality: "Oslo",
                addressCountry: "NO",
              },
            },
            address: {
              "@type": "PostalAddress",
              addressLocality: "Oslo",
              addressRegion: "Grünerløkka",
              addressCountry: "NO",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            name: t.siteName,
            url: `${siteUrl}/${lang}`,
            inLanguage: htmlLang[lang],
            publisher: { "@id": `${siteUrl}/#organization` },
          },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="bg-gold/20 pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase">
            {t.home.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] font-semibold text-balance sm:text-6xl">
            {t.home.title}
          </h1>
          <p className="text-ink-soft mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">
            {t.home.lead}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/${lang}/meetings`}
              className="bg-ink text-paper hover:bg-accent rounded-full px-6 py-3.5 text-center font-medium transition-colors"
            >
              {t.home.ctaMeetings}
            </Link>
            <Link
              href={`/${lang}/contact`}
              className="border-ink/20 hover:bg-sand rounded-full border px-6 py-3.5 text-center font-medium transition-colors"
            >
              {t.home.ctaContact}
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming meetings */}
      <section aria-labelledby="upcoming" className="mx-auto max-w-6xl px-5">
        <div className="flex items-end justify-between gap-4">
          <h2 id="upcoming" className="font-serif text-3xl font-semibold">
            {t.home.upcoming}
          </h2>
          <Link
            href={`/${lang}/meetings`}
            className="text-accent hover:text-accent-dark shrink-0 font-medium"
          >
            {t.home.allMeetings} →
          </Link>
        </div>
        {meetings.length ? (
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {meetings.map((m) => (
              <MeetingCard key={m._id} meeting={m} locale={lang} t={t} />
            ))}
          </div>
        ) : (
          <p className="text-ink-soft mt-6">{t.meetings.none}</p>
        )}
      </section>

      {/* Ikeda feature */}
      <section aria-labelledby="ikeda" className="mx-auto mt-20 max-w-6xl px-5">
        <div className="bg-deep text-on-deep grid overflow-hidden rounded-3xl md:grid-cols-5">
          <div className="p-8 sm:p-12 md:col-span-3">
            <h2 id="ikeda" className="font-serif text-3xl font-semibold sm:text-4xl">
              {t.home.ikedaTitle}
            </h2>
            <p className="text-on-deep/80 mt-4 max-w-xl text-lg leading-relaxed">
              {t.home.ikedaText}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/${lang}/ikeda`}
                className="bg-on-deep text-deep hover:bg-gold rounded-full px-6 py-3.5 text-center font-medium"
              >
                {t.home.readTribute}
              </Link>
              <Link
                href={`/${lang}/ikeda/timeline`}
                className="border-on-deep/30 hover:bg-on-deep/10 rounded-full border px-6 py-3.5 text-center font-medium"
              >
                {t.home.seeTimeline}
              </Link>
            </div>
          </div>
          <div
            aria-hidden
            className="relative hidden items-center justify-center md:col-span-2 md:flex"
          >
            <span className="text-gold/80 font-serif text-[9rem] leading-none">1928</span>
            <span className="text-on-deep/30 absolute bottom-10 font-serif text-5xl">2023</span>
          </div>
        </div>
      </section>

      {/* News + welcome */}
      <section className="mx-auto mt-20 grid max-w-6xl gap-10 px-5 lg:grid-cols-3">
        <div className="lg:col-span-2" aria-labelledby="news">
          <div className="flex items-end justify-between gap-4">
            <h2 id="news" className="font-serif text-3xl font-semibold">
              {t.home.latestNews}
            </h2>
            <Link
              href={`/${lang}/news`}
              className="text-accent hover:text-accent-dark shrink-0 font-medium"
            >
              {t.home.allNews} →
            </Link>
          </div>
          {posts.length ? (
            <ul className="divide-line border-line mt-6 divide-y border-y">
              {posts.map((post) => (
                <li key={post._id}>
                  <Link href={`/${lang}/news/${post.slug}`} className="group block py-5">
                    <time dateTime={post.publishedAt} className="text-ink-soft text-sm">
                      {formatDate(post.publishedAt, lang)}
                    </time>
                    <h3 className="group-hover:text-accent mt-1 font-serif text-xl font-semibold">
                      {pick(post.title, lang)}
                    </h3>
                    {post.excerpt && (
                      <p className="text-ink-soft mt-1">{pick(post.excerpt, lang)}</p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-ink-soft mt-6">{t.news.none}</p>
          )}
        </div>
        <aside className="bg-sand self-start rounded-2xl p-7">
          <h2 className="font-serif text-2xl font-semibold">{t.home.welcomeTitle}</h2>
          <p className="mt-3 leading-relaxed">{t.home.welcomeText}</p>
          <Link
            href={`/${lang}/contact`}
            className="text-accent hover:text-accent-dark mt-5 inline-block font-medium"
          >
            {t.home.ctaContact} →
          </Link>
        </aside>
      </section>
    </>
  );
}
