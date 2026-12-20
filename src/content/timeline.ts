import { locales, type Locale } from "@/i18n/config";
import no from "./timeline-text/no";
import en from "./timeline-text/en";
import pt from "./timeline-text/pt";
import es from "./timeline-text/es";
import fr from "./timeline-text/fr";
import de from "./timeline-text/de";
import it from "./timeline-text/it";
import sv from "./timeline-text/sv";
import ja from "./timeline-text/ja";
import zh from "./timeline-text/zh";
import ko from "./timeline-text/ko";
import hi from "./timeline-text/hi";

/**
 * Key events in Daisaku Ikeda's life, written in our own words.
 * Dates follow the official timeline at https://www.daisakuikeda.org/main/profile/timeline/
 * date: "YYYY-MM-DD", "YYYY-MM" or "YYYY". kind "personal" is his own life; "parallel" is
 * Soka Gakkai and world events, as in the two columns of the original.
 * The text for each language is in ./timeline-text/<language>.ts, keyed by entry id.
 */
export type TimelineEntry = {
  /** Stable key, e.g. "1960-05-03-personal". Timeline photos in Sanity point to it. */
  id: string;
  date: string;
  kind: "personal" | "parallel";
  text: Record<Locale, string>;
};

const texts: Record<Locale, Record<string, string>> = {
  no,
  en,
  pt,
  es,
  fr,
  de,
  it,
  sv,
  ja,
  zh,
  ko,
  hi,
};

const events: [date: string, kind: "personal" | "parallel"][] = [
  ["1928-01-02", "personal"],
  ["1930-11-18", "parallel"],
  ["1941-12-07", "parallel"],
  ["1943-07-06", "parallel"],
  ["1944-11-18", "parallel"],
  ["1945-05-24", "personal"],
  ["1945-07-03", "parallel"],
  ["1945-08", "parallel"],
  ["1945-10-24", "parallel"],
  ["1947-05-30", "personal"],
  ["1947-08-14", "personal"],
  ["1947-08-24", "personal"],
  ["1949-01-03", "personal"],
  ["1951-05-03", "parallel"],
  ["1952-05-03", "personal"],
  ["1953-01-02", "personal"],
  ["1957-07-03", "personal"],
  ["1957-09-08", "parallel"],
  ["1958-04-02", "parallel"],
  ["1960-05-03", "personal"],
  ["1960-10-02", "personal"],
  ["1961-08-13", "parallel"],
  ["1961-10-04", "personal"],
  ["1962-01-25", "personal"],
  ["1962-01-27", "personal"],
  ["1962-10-22", "parallel"],
  ["1963-10-18", "personal"],
  ["1964-11-17", "personal"],
  ["1964-12-02", "personal"],
  ["1968-04", "personal"],
  ["1968-09-08", "personal"],
  ["1971-04", "personal"],
  ["1972-05-05", "personal"],
  ["1972-09-29", "parallel"],
  ["1974-05-30", "personal"],
  ["1974-09-08", "personal"],
  ["1974-12-05", "personal"],
  ["1975-01-10", "parallel"],
  ["1975-01-26", "personal"],
  ["1975-05-27", "personal"],
  ["1978-05-22", "personal"],
  ["1979-04-24", "personal"],
  ["1983-01-25", "personal"],
  ["1983-05-12", "parallel"],
  ["1983-08-08", "personal"],
  ["1983-11-03", "personal"],
  ["1984-10-03", "personal"],
  ["1987-02", "personal"],
  ["1989-11-09", "parallel"],
  ["1990-02-11", "parallel"],
  ["1990-07-27", "personal"],
  ["1990-10-31", "personal"],
  ["1993-01-30", "personal"],
  ["1993-08-06", "personal"],
  ["1993-09-24", "personal"],
  ["1995-11-23", "parallel"],
  ["1996-02-11", "personal"],
  ["1996-06-13", "personal"],
  ["1998-10-26", "parallel"],
  ["2001-05", "personal"],
  ["2001-09-11", "parallel"],
  ["2005-01-26", "parallel"],
  ["2005-02-18", "personal"],
  ["2006-10-07", "personal"],
  ["2007-09-08", "parallel"],
  ["2009-09-08", "personal"],
  ["2011-03-11", "parallel"],
  ["2013-11", "parallel"],
  ["2018-08-06", "personal"],
  ["2020-03-11", "parallel"],
  ["2021-01-22", "parallel"],
  ["2022-04-28", "personal"],
  ["2023-11-15", "personal"],
  ["2023-11-23", "parallel"],
];

export const timeline: TimelineEntry[] = events.map(([date, kind]) => {
  const id = `${date}-${kind}`;
  const text = Object.fromEntries(
    locales.map((l) => [l, texts[l][id] || texts.en[id] || ""]),
  ) as Record<Locale, string>;
  return { id, date, kind, text };
});

export const timelineSource = "https://www.daisakuikeda.org/main/profile/timeline/";
