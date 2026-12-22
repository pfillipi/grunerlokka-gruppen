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
  const title = pick(meeting.title, locale);
  const kind = t.meetings.types[meeting.kind ?? "other"];
  const venue = pick(meeting.venue, locale);
  return (
    <article className="border-line bg-card flex flex-col rounded-2xl border p-6">
      {kind !== title && (
        <p className="text-accent mb-2 text-sm font-medium tracking-wide uppercase">{kind}</p>
      )}
      <h3 className="font-serif text-xl font-semibold">{title}</h3>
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
        {venue ? (
          <span>
            <span aria-hidden>📍 </span>
            {venue}
            {meeting.address && (
              <>
                {", "}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(meeting.address)}`}
                  className="hover:text-accent underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {meeting.address} <span aria-hidden="true">↗</span>
                </a>
              </>
            )}
          </span>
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
