import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { contactEmail } from "@/components/Footer";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/contact",
    title: t.contact.title,
    description: t.contact.description,
    siteName: t.siteName,
  });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <PageHeader eyebrow={t.home.eyebrow} title={t.contact.title} intro={t.contact.intro} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-5">
        <div className="relative lg:col-span-3">
          <ContactForm locale={lang} t={t.contact} />
        </div>
        <aside className="bg-sand self-start rounded-2xl p-7 lg:col-span-2">
          <h2 className="font-serif text-2xl font-semibold">{t.home.welcomeTitle}</h2>
          <p className="mt-3 leading-relaxed">{t.home.welcomeText}</p>
          {contactEmail && (
            <p className="mt-5">
              {t.contact.orEmail}{" "}
              <a
                href={`mailto:${contactEmail}`}
                className="text-accent font-medium underline underline-offset-4"
              >
                {contactEmail}
              </a>
            </p>
          )}
        </aside>
      </section>
    </>
  );
}
