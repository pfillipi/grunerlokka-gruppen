import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";

const LAST_UPDATED = "2026-12-20";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/privacy",
    title: t.privacy.title,
    description: t.privacy.description,
    siteName: t.siteName,
  });
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <PageHeader title={t.privacy.title} intro={t.privacy.description} />
      <div className="mx-auto max-w-3xl px-5">
        {t.privacy.sections.map((s) => (
          <section key={s.h} className="mt-8 first:mt-0">
            <h2 className="font-serif text-2xl font-semibold">{s.h}</h2>
            <p className="mt-2 leading-relaxed">{s.p}</p>
          </section>
        ))}
        <p className="text-ink-soft mt-10 text-sm">
          {t.privacy.updated}: <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED, lang)}</time>
        </p>
      </div>
    </>
  );
}
