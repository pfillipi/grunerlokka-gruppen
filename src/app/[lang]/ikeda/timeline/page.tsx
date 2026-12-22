import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, pick, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { timeline, timelineSource, type TimelineEntry } from "@/content/timeline";
import { ExternalLink } from "@/components/ExternalLink";
import { getTimelinePhotos, type TimelinePhoto } from "@/lib/content";
import { formatDecade, formatTimelineDay } from "@/lib/format";
import { pageMetadata } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[lang]/ikeda/timeline">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/ikeda/timeline",
    title: t.ikeda.timelineTitle,
    description: t.ikeda.timelineDescription,
    siteName: t.siteName,
  });
}

type Year = { year: string; personal: TimelineEntry[]; parallel: TimelineEntry[] };

/** Groups entries by decade, then by year, keeping the two columns apart. */
function byDecade(entries: TimelineEntry[]) {
  const decades = new Map<number, Map<string, Year>>();
  for (const entry of entries) {
    const year = entry.date.slice(0, 4);
    const decade = Math.floor(Number(year) / 10) * 10;
    if (!decades.has(decade)) decades.set(decade, new Map());
    const years = decades.get(decade)!;
    if (!years.has(year)) years.set(year, { year, personal: [], parallel: [] });
    years.get(year)![entry.kind].push(entry);
  }
  return [...decades.entries()].map(([decade, years]) => ({ decade, years: [...years.values()] }));
}

function Entry({
  entry,
  photo,
  locale,
  t,
}: {
  entry: TimelineEntry;
  photo?: TimelinePhoto;
  locale: Locale;
  t: Dictionary;
}) {
  const day = formatTimelineDay(entry.date, locale);
  return (
    <li>
      {day && (
        <time dateTime={entry.date} className="text-accent block text-sm font-medium">
          {day}
        </time>
      )}
      <p className="leading-relaxed">{entry.text[locale]}</p>
      {photo && (
        <figure className="mt-3">
          <Image
            src={photo.url}
            alt={pick(photo.alt, locale)}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 400px, 100vw"
            className="w-full max-w-md rounded-xl"
          />
          <figcaption className="text-ink-soft mt-1.5 text-sm">
            {pick(photo.alt, locale)}{" "}
            <span className="whitespace-nowrap">
              ({t.ikeda.photo}: {photo.credit})
            </span>
          </figcaption>
        </figure>
      )}
    </li>
  );
}

export default async function TimelinePage({ params }: PageProps<"/[lang]/ikeda/timeline">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const photos = await getTimelinePhotos();
  const decades = byDecade(timeline);

  return (
    <>
      <PageHeader
        eyebrow={t.nav.ikeda}
        title={t.ikeda.timelineTitle}
        intro={t.ikeda.timelineIntro}
      />

      {/* Decade jump links: a sticky, horizontally scrollable bar on mobile */}
      <nav
        aria-label={t.ikeda.filterAll}
        className="border-line bg-paper sticky top-16 z-30 border-y"
      >
        <ul className="mx-auto flex max-w-6xl [scrollbar-width:none] gap-1 overflow-x-auto px-5 py-2.5">
          {decades.map(({ decade }) => (
            <li key={decade}>
              <a
                href={`#d${decade}`}
                className="hover:bg-sand block rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap tabular-nums"
              >
                {formatDecade(decade, lang)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-5 pt-10">
        {/* Colour key on phones; wide screens get column headings per decade */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium lg:hidden">
          <span className="flex items-center gap-2">
            <span aria-hidden className="bg-accent h-3 w-3 shrink-0 rounded-full" />
            {t.ikeda.personalEvents}
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="bg-gold h-3 w-3 shrink-0 rounded-full" />
            {t.ikeda.parallelEvents}
          </span>
        </div>

        {decades.map(({ decade, years }) => (
          <section
            key={decade}
            id={`d${decade}`}
            aria-labelledby={`h${decade}`}
            className="scroll-mt-32"
          >
            <h2
              id={`h${decade}`}
              className="text-gold/70 mt-10 mb-2 font-serif text-5xl font-semibold tabular-nums"
            >
              {formatDecade(decade, lang)}
            </h2>
            <div
              aria-hidden
              className="hidden pb-2 text-sm font-semibold tracking-wider uppercase lg:grid lg:grid-cols-[6rem_1fr_1fr] lg:gap-x-10"
            >
              <span />
              <span className="text-accent">{t.ikeda.personalEvents}</span>
              <span className="text-gold">{t.ikeda.parallelEvents}</span>
            </div>
            <ol>
              {years.map(({ year, personal, parallel }) => (
                <li
                  key={year}
                  className="border-line grid gap-x-10 gap-y-4 border-t py-6 lg:grid-cols-[6rem_1fr_1fr]"
                >
                  <h3 className="font-serif text-2xl font-semibold tabular-nums">{year}</h3>

                  <div
                    className={`${personal.length ? "border-accent border-l-2 pl-4" : "hidden lg:block"}`}
                  >
                    <p className="text-accent mb-2 text-xs font-semibold tracking-wider uppercase lg:sr-only">
                      {t.ikeda.personalEvents}
                    </p>
                    <ul className="space-y-4">
                      {personal.map((entry) => (
                        <Entry
                          key={entry.id}
                          entry={entry}
                          photo={photos[entry.id]}
                          locale={lang}
                          t={t}
                        />
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`${parallel.length ? "border-gold border-l-2 pl-4" : "hidden lg:block"} text-ink-soft`}
                  >
                    <p className="text-gold mb-2 text-xs font-semibold tracking-wider uppercase lg:sr-only">
                      {t.ikeda.parallelEvents}
                    </p>
                    <ul className="space-y-4">
                      {parallel.map((entry) => (
                        <Entry
                          key={entry.id}
                          entry={entry}
                          photo={photos[entry.id]}
                          locale={lang}
                          t={t}
                        />
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <p className="text-ink-soft mt-6 text-sm">
          {t.ikeda.source}{" "}
          <ExternalLink
            href={timelineSource}
            title={t.ikeda.timelineTitle}
            text={t.links.timeline}
            site="daisakuikeda.org"
            newTab={t.links.newTab}
          >
            {t.ikeda.sourceName}
          </ExternalLink>
          .
        </p>
        <Link
          href={`/${lang}/ikeda`}
          className="text-accent hover:text-accent-dark mt-8 inline-block font-medium"
        >
          ← {t.ikeda.toTribute}
        </Link>
      </div>
    </>
  );
}
