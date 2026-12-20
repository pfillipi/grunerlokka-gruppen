import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[lang]/news">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/news",
    title: t.news.title,
    description: t.news.description,
    siteName: t.siteName,
  });
}

export default async function NewsPage({ params }: PageProps<"/[lang]/news">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const posts = await getPosts();

  return (
    <>
      <PageHeader eyebrow={t.siteName} title={t.news.title} intro={t.news.intro} />
      <section className="mx-auto max-w-3xl px-5">
        {posts.length ? (
          <ul className="divide-line border-line divide-y border-y">
            {posts.map((post) => (
              <li key={post._id}>
                <Link href={`/${lang}/news/${post.slug}`} className="group block py-6">
                  <time dateTime={post.publishedAt} className="text-ink-soft text-sm">
                    {formatDate(post.publishedAt, lang)}
                  </time>
                  <h2 className="group-hover:text-accent mt-1 font-serif text-2xl font-semibold">
                    {pick(post.title, lang)}
                  </h2>
                  {post.excerpt && (
                    <p className="text-ink-soft mt-2 leading-relaxed">{pick(post.excerpt, lang)}</p>
                  )}
                  <span className="text-accent mt-3 inline-block font-medium">
                    {t.news.readMore} →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-soft text-lg">{t.news.none}</p>
        )}
      </section>
    </>
  );
}
