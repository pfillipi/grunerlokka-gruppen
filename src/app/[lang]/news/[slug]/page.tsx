import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, htmlLang, locales, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getPost, getPosts } from "@/lib/content";
import { formatDate, paragraphs } from "@/lib/format";
import { pageMetadata, siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

/** Stands in when there are no posts yet: Cache Components needs at least one param, and the page shows 404 for it. */
const NO_POSTS_SLUG = "_";

export async function generateStaticParams() {
  const posts = await getPosts(200);
  if (posts.length === 0) return [{ lang: locales[0], slug: NO_POSTS_SLUG }];
  return locales.flatMap((lang) => posts.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/news/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const post = await getPost(slug);
  if (!post) return {};
  const t = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: `/news/${post.slug}`,
    title: pick(post.title, lang),
    description: pick(post.excerpt, lang) || t.news.description,
    siteName: t.siteName,
    type: "article",
  });
}

export default async function NewsPostPage({ params }: PageProps<"/[lang]/news/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const post = await getPost(slug);
  if (!post) notFound();
  const t = getDictionary(lang);
  const title = pick(post.title, lang);
  const body = pick(post.body, lang);

  return (
    <article className="mx-auto max-w-2xl px-5 pt-14 sm:pt-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: title,
          description: pick(post.excerpt, lang),
          datePublished: post.publishedAt,
          inLanguage: htmlLang[lang],
          mainEntityOfPage: `${siteUrl}/${lang}/news/${post.slug}`,
          author: { "@type": "Organization", name: t.siteName },
          publisher: { "@type": "Organization", name: t.siteName },
        }}
      />
      <Link
        href={`/${lang}/news`}
        className="text-accent hover:text-accent-dark text-sm font-medium"
      >
        ← {t.news.back}
      </Link>
      <time dateTime={post.publishedAt} className="text-ink-soft mt-8 block">
        {formatDate(post.publishedAt, lang)}
      </time>
      <h1 className="mt-2 font-serif text-4xl leading-tight font-semibold text-balance sm:text-5xl">
        {title}
      </h1>
      {post.excerpt && (
        <p className="text-ink-soft mt-5 text-xl leading-relaxed">{pick(post.excerpt, lang)}</p>
      )}
      {body && (
        <div className="prose-text mt-8">
          {paragraphs(body).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
    </article>
  );
}
