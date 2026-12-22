import type { MetadataRoute } from "next";
import { htmlLang, locales } from "@/i18n/config";
import { getPosts } from "@/lib/content";
import { siteUrl, staticPaths } from "@/lib/site";

function languages(path: string) {
  return Object.fromEntries(locales.map((l) => [htmlLang[l], `${siteUrl}/${l}${path}`]));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts(500);
  const pages = staticPaths.flatMap((path) =>
    locales.map((l) => ({
      url: `${siteUrl}/${l}${path}`,
      changeFrequency: (path === "" || path === "/meetings" || path === "/news"
        ? "weekly"
        : "yearly") as "weekly" | "yearly",
      priority:
        path === "" ? 1 : path.startsWith("/ikeda") || path.startsWith("/soka-gakkai") ? 0.8 : 0.6,
      alternates: { languages: languages(path) },
    })),
  );
  const news = posts.flatMap((post) =>
    locales.map((l) => ({
      url: `${siteUrl}/${l}/news/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.5,
      alternates: { languages: languages(`/news/${post.slug}`) },
    })),
  );
  return [...pages, ...news];
}
