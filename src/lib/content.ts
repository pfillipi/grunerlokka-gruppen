import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createClient, defineQuery } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";
import type { Locale } from "@/i18n/config";

type Localized = Partial<Record<Locale, string>>;

export type Meeting = {
  _id: string;
  title: Localized;
  kind?: "discussion" | "study" | "gongyo" | "youth" | "other";
  start: string;
  end?: string;
  description?: Localized;
  publicVenue?: string;
};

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
  return query<Meeting[]>(upcomingMeetingsQuery, { limit }, exampleMeetings().slice(0, limit));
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
// Example content, shown only until a Sanity project is connected.
// ---------------------------------------------------------------------------

function nextWeekday(weekday: number, hour: number, weeksAhead = 0) {
  const d = new Date();
  d.setDate(d.getDate() + ((weekday - d.getDay() + 7) % 7 || 7) + weeksAhead * 7);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

function exampleMeetings(): Meeting[] {
  const meetings: Meeting[] = [
    {
      _id: "example-1",
      kind: "discussion",
      start: nextWeekday(3, 19),
      title: {
        no: "Samtalemøte",
        en: "Discussion meeting",
        pt: "Reunião de palestra",
        ja: "座談会",
        es: "Reunión de diálogo",
      },
      description: {
        no: "Vi messer sammen, deler erfaringer og snakker om et tema fra buddhismen. Nye er hjertelig velkommen.",
        en: "We chant together, share experiences and talk about a Buddhist theme. Newcomers are warmly welcome.",
        pt: "Recitamos juntos, compartilhamos experiências e conversamos sobre um tema budista. Novos amigos são muito bem-vindos.",
        ja: "ともに唱題し、体験を語り合い、仏法のテーマについて語り合います。初めての方も大歓迎です。",
        es: "Entonamos juntos, compartimos experiencias y conversamos sobre un tema budista. Las personas nuevas son bienvenidas.",
      },
    },
    {
      _id: "example-2",
      kind: "study",
      start: nextWeekday(0, 17, 1),
      title: {
        no: "Studiemøte",
        en: "Study meeting",
        pt: "Reunião de estudo",
        ja: "勉強会",
        es: "Reunión de estudio",
      },
      description: {
        no: "Vi leser og drøfter et av Nichirens brev sammen.",
        en: "We read and discuss one of Nichiren's letters together.",
        pt: "Lemos e discutimos juntos uma das cartas de Nichiren.",
        ja: "日蓮大聖人の御書をともに拝読し、語り合います。",
        es: "Leemos y comentamos juntos una de las cartas de Nichiren.",
      },
    },
    {
      _id: "example-3",
      kind: "gongyo",
      start: nextWeekday(6, 10, 1),
      title: {
        no: "Felles messing",
        en: "Chanting together",
        pt: "Recitação conjunta",
        ja: "唱題会",
        es: "Entonación conjunta",
      },
    },
  ];
  return meetings.sort((a, b) => a.start.localeCompare(b.start));
}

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
      no: "Her finner du møter, nyheter og en hyllest til Daisaku Ikeda – på fem språk.",
      en: "Here you'll find meetings, news and a tribute to Daisaku Ikeda – in five languages.",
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
