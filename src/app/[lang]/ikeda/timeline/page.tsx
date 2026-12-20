import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { timeline, timelineSource, type TimelineEntry } from "@/content/timeline";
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

function byDecade(entries: TimelineEntry[]) {
  const groups = new Map<number, Map<string, TimelineEntry[]>>();
  for (const entry of entries) {
    const year = entry.date.slice(0, 4);
    const decade = Math.floor(Number(year) / 10) * 10;
    if (!groups.has(decade)) groups.set(decade, new Map());
    const years = groups.get(decade)!;
    if (!years.has(year)) years.set(year, []);
    years.get(year)!.push(entry);
  }
  return [...groups.entries()];
}

export default async function TimelinePage({ params }: PageProps<"/[lang]/ikeda/timeline">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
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
        className="border-line bg-paper/95 sticky top-16 z-30 border-y backdrop-blur"
      >
        <ul className="mx-auto flex max-w-6xl [scrollbar-width:none] gap-1 overflow-x-auto px-5 py-2.5">
          {decades.map(([decade]) => (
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

      <div className="mx-auto max-w-3xl px-5 pt-10">
        {decades.map(([decade, years]) => (
          <section
            key={decade}
            id={`d${decade}`}
            aria-labelledby={`h${decade}`}
            className="scroll-mt-32"
          >
            <h2
              id={`h${decade}`}
              className="text-gold/70 mt-6 mb-4 font-serif text-5xl font-semibold tabular-nums"
            >
              {formatDecade(decade, lang)}
            </h2>
            <ol className="border-line relative border-l-2">
              {[...years.entries()].map(([year, entries]) => (
                <li key={year} className="relative pb-8 pl-7 sm:pl-10">
                  <span
                    aria-hidden
                    className="border-paper bg-accent absolute top-2 -left-[9px] h-4 w-4 rounded-full border-4"
                  />
                  <h3 className="font-serif text-2xl font-semibold tabular-nums">{year}</h3>
                  <ul className="mt-2 space-y-3">
                    {entries.map((entry) => {
                      const day = formatTimelineDay(entry.date, lang);
                      return (
                        <li
                          key={entry.date + entry.text.en}
                          className={
                            entry.kind === "world"
                              ? "bg-sand text-ink-soft rounded-xl px-4 py-3"
                              : ""
                          }
                        >
                          {day && (
                            <time
                              dateTime={entry.date}
                              className="text-accent block text-sm font-medium"
                            >
                              {day}
                            </time>
                          )}
                          <p className="leading-relaxed">
                            {entry.kind === "world" && <span aria-hidden>🌐 </span>}
                            {entry.text[lang]}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <p className="text-ink-soft mt-6 text-sm">
          {t.ikeda.source}{" "}
          <a
            href={timelineSource}
            className="hover:text-accent underline underline-offset-4"
            rel="noopener"
          >
            {t.ikeda.sourceName}
          </a>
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
