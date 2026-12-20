import Link from "next/link";
import { pick, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Meeting } from "@/lib/content";
import { formatDateTime, formatTime, paragraphs } from "@/lib/format";

export function MeetingCard({
  meeting,
  locale,
  t,
}: {
  meeting: Meeting;
  locale: Locale;
  t: Dictionary;
}) {
  const description = pick(meeting.description, locale);
  const kind = t.meetings.types[meeting.kind ?? "other"];
  return (
    <article className="border-line flex flex-col rounded-2xl border bg-white/70 p-6">
      <p className="text-accent text-sm font-medium tracking-wide uppercase">{kind}</p>
      <h3 className="mt-2 font-serif text-xl font-semibold">{pick(meeting.title, locale)}</h3>
      <p className="text-ink-soft mt-3">
        <time dateTime={meeting.start} className="inline-block first-letter:uppercase">
          {formatDateTime(meeting.start, locale)}
        </time>
        {meeting.end && <> – {formatTime(meeting.end, locale)}</>}
      </p>
      {description && (
        <div className="mt-3 text-[0.97rem] leading-relaxed">
          {paragraphs(description).map((p, i) => (
            <p key={i} className={i ? "mt-2" : ""}>
              {p}
            </p>
          ))}
        </div>
      )}
      <p className="mt-auto pt-5 text-sm">
        {meeting.publicVenue ? (
          <span>📍 {meeting.publicVenue}</span>
        ) : (
          <>
            <span className="text-ink-soft">{t.meetings.whereOnRequest} · </span>
            <Link
              href={`/${locale}/contact`}
              className="text-accent hover:text-accent-dark font-medium underline underline-offset-4"
            >
              {t.meetings.askForAddress}
            </Link>
          </>
        )}
      </p>
    </article>
  );
}
