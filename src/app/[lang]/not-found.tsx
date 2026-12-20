"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function NotFound() {
  const params = useParams<{ lang: string }>();
  const lang = params?.lang && hasLocale(params.lang) ? params.lang : defaultLocale;
  const t = getDictionary(lang);
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="text-gold font-serif text-7xl">404</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold">{t.notFound.title}</h1>
      <p className="text-ink-soft mt-3">{t.notFound.text}</p>
      <Link
        href={`/${lang}`}
        className="bg-ink text-paper hover:bg-accent mt-8 inline-block rounded-full px-6 py-3 font-medium"
      >
        {t.notFound.back}
      </Link>
    </div>
  );
}
