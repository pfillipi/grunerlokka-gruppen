import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createClient, defineQuery } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";
import type { Locale } from "@/i18n/config";
import { upcomingScheduledMeetings, type MeetingKind } from "@/content/meetings";

type Localized = Partial<Record<Locale, string>>;

export type Meeting = {
  _id: string;
  title: Localized;
  kind?: MeetingKind;
  start: string;
  end?: string;
  description?: Localized;
  /** Name of a public venue. Meetings in private homes have none. */
  venue?: Localized;
  address?: string;
};

type SanityMeeting = Omit<Meeting, "venue" | "address"> & { publicVenue?: string };

export type TimelinePhoto = {
  entry: string;
  alt: Localized;
  credit: string;
  url: string;
  width: number;
  height: number;
};

export type Post = {
  _id: string;
  title: Localized;
  slug: string;
  publishedAt: string;
  excerpt?: Localized;
  body?: Localized;
};

/** Content changes in Sanity show up on the site within this many seconds. */
export const REVALIDATE_SECONDS = 300;

const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" })
  : null;

const upcomingMeetingsQuery = defineQuery(
  `*[_type == "meeting" && coalesce(end, start) >= now()] | order(start asc)[0...$limit]{
    _id, title, kind, start, end, description, publicVenue
  }`,
);

const postsQuery = defineQuery(
  `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc)[0...$limit]{
    _id, title, "slug": slug.current, publishedAt, excerpt
  }`,
);

const postQuery = defineQuery(
  `*[_type == "post" && slug.current == $slug && publishedAt <= now()][0]{
    _id, title, "slug": slug.current, publishedAt, excerpt, body
  }`,
);

function cacheForAWhile() {
  cacheLife({ stale: 60, revalidate: REVALIDATE_SECONDS, expire: 86400 });
  cacheTag("sanity");
}

const timelinePhotosQuery = defineQuery(
  `*[_type == "timelinePhoto" && defined(image.asset)]{
    entry, alt, credit,
    "url": image.asset->url,
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height
  }`,
);

async function query<T>(groq: string, params: Record<string, unknown>, fallback: T): Promise<T> {
  if (!client) return fallback;
  try {
    return await client.fetch<T>(groq, params);
  } catch (error) {
    console.error("Sanity query failed", error);
    return fallback;
  }
}

export async function getUpcomingMeetings(limit = 50) {
  "use cache";
  cacheForAWhile();
  const now = new Date();
  const fromSanity = await query<SanityMeeting[]>(upcomingMeetingsQuery, { limit }, []);
  const extra: Meeting[] = fromSanity.map(({ publicVenue, ...m }) => ({
    ...m,
    venue: publicVenue ? { no: publicVenue } : undefined,
  }));
  return [...upcomingScheduledMeetings(now), ...extra]
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, limit);
}

export async function getPosts(limit = 50) {
  "use cache";
  cacheForAWhile();
  return query<Post[]>(postsQuery, { limit }, examplePosts.slice(0, limit));
}

export async function getPost(slug: string) {
  "use cache";
  cacheForAWhile();
  return query<Post | null>(postQuery, { slug }, examplePosts.find((p) => p.slug === slug) ?? null);
}

/** Photos for the timeline, keyed by timeline entry id. */
export async function getTimelinePhotos(): Promise<Record<string, TimelinePhoto>> {
  "use cache";
  cacheForAWhile();
  const photos = await query<TimelinePhoto[]>(timelinePhotosQuery, {}, []);
  return Object.fromEntries(photos.map((p) => [p.entry, p]));
}

// ---------------------------------------------------------------------------
// Example news, shown only until a Sanity project is connected.
// ---------------------------------------------------------------------------

const examplePosts: Post[] = [
  {
    _id: "example-post",
    slug: "velkommen",
    publishedAt: "2026-12-01T10:00:00.000Z",
    title: {
      no: "Velkommen til vår nye nettside",
      en: "Welcome to our new website",
      pt: "Bem-vindos ao nosso novo site",
      ja: "新しいウェブサイトへようこそ",
      es: "Bienvenidos a nuestro nuevo sitio web",
    },
    excerpt: {
      no: "Her finner du møter, nyheter og en hyllest til Daisaku Ikeda – på tolv språk.",
      en: "Here you'll find meetings, news and a tribute to Daisaku Ikeda – in twelve languages.",
      pt: "Aqui você encontra reuniões, notícias e uma homenagem a Daisaku Ikeda – em cinco idiomas.",
      ja: "会合の案内、お知らせ、池田大作への追悼を5つの言語でお届けします。",
      es: "Aquí encontrarás reuniones, noticias y un homenaje a Daisaku Ikeda, en cinco idiomas.",
    },
    body: {
      no: "Dette er et eksempel på en nyhet. Når nettsiden er koblet til Sanity, skriver du nyheter og møter i redigeringsverktøyet på /studio.\n\nNyheter kan skrives på norsk alene; mangler en oversettelse, vises den norske teksten.",
      en: "This is an example news item. Once the site is connected to Sanity, you write news and meetings in the editor at /studio.\n\nNews can be written in Norwegian alone; if a translation is missing, the Norwegian text is shown.",
    },
  },
];
