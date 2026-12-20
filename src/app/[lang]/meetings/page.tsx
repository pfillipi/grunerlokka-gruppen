import { notFound } from "next/navigation";
import { hasLocale, htmlLang, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getUpcomingMeetings } from "@/lib/content";
import { pageMetadata, siteUrl } from "@/lib/site";
import { MeetingCard } from "@/components/MeetingCard";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]/meetings">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/meetings",
    title: t.meetings.title,
    description: t.meetings.description,
    siteName: t.siteName,
  });
}

export default async function MeetingsPage({ params }: PageProps<"/[lang]/meetings">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const meetings = await getUpcomingMeetings();

  return (
    <>
      {meetings.length > 0 && (
        <JsonLd
          data={meetings.map((m) => ({
            "@context": "https://schema.org",
            "@type": "Event",
            name: pick(m.title, lang),
            description: pick(m.description, lang) || t.meetings.types[m.kind ?? "other"],
            startDate: m.start,
            ...(m.end ? { endDate: m.end } : {}),
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            inLanguage: htmlLang[lang],
            isAccessibleForFree: true,
            location: {
              "@type": "Place",
              name: m.publicVenue || "Grünerløkka, Oslo",
              address: { "@type": "PostalAddress", addressLocality: "Oslo", addressCountry: "NO" },
            },
            organizer: { "@type": "Organization", name: t.siteName, url: `${siteUrl}/${lang}` },
          }))}
        />
      )}
      <PageHeader eyebrow={t.home.eyebrow} title={t.meetings.title} intro={t.meetings.intro} />
      <section className="mx-auto max-w-6xl px-5">
        {meetings.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {meetings.map((m) => (
              <MeetingCard key={m._id} meeting={m} locale={lang} t={t} />
            ))}
          </div>
        ) : (
          <p className="text-ink-soft text-lg">{t.meetings.none}</p>
        )}
      </section>
    </>
  );
}
