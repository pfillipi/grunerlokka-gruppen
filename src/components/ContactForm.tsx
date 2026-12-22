"use client";

import Link from "next/link";
import { useActionState, useRef } from "react";
import { sendContactMessage, type ContactState } from "@/app/[lang]/contact/actions";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-card px-4 py-3 text-base outline-none focus:border-ink focus-visible:outline-none focus:ring-2 focus:ring-gold/60";

export function ContactForm({ locale, t }: { locale: Locale; t: Dictionary["contact"] }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContactMessage, {
    status: "idle",
  });
  const emailRef = useRef<HTMLInputElement>(null);
  const v = state.values;
  const problem: Partial<Record<ContactState["status"], string>> = {
    invalid: t.invalid,
    error: t.error,
    emailNotFound: t.emailNotFound,
    phoneInvalid: t.phoneInvalid,
    whatsappNeedsPhone: t.whatsappNeedsPhone,
  };

  const applySuggestion = () => {
    if (!emailRef.current || !state.suggestion) return;
    emailRef.current.value = state.suggestion;
    emailRef.current.focus();
  };

  if (state.status === "success") {
    return (
      <p role="status" className="bg-sand rounded-2xl p-6 text-lg">
        {t.success}
      </p>
    );
  }

  return (
    <form action={action} className="grid gap-5" noValidate={false}>
      <input type="hidden" name="lang" value={locale} />
      {state.status === "emailSuggestion" && v && (
        <input type="hidden" name="keptEmail" value={v.email} />
      )}
      {/* Honeypot for spam bots, hidden from people and screen readers */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="block">
        <span className="font-medium">{t.name}</span>
        <input
          name="name"
          required
          autoComplete="name"
          maxLength={200}
          defaultValue={v?.name}
          className={field}
        />
      </label>
      <label className="block">
        <span className="font-medium">{t.email}</span>
        <input
          ref={emailRef}
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={200}
          defaultValue={v?.email}
          aria-invalid={state.status === "emailNotFound" || undefined}
          className={field}
        />
      </label>
      {state.status === "emailSuggestion" && state.suggestion && (
        <div role="alert" className="bg-sand -mt-2 rounded-xl px-4 py-3">
          <p>
            {t.didYouMean}{" "}
            <button
              type="button"
              onClick={applySuggestion}
              className="text-accent hover:text-accent-dark font-medium underline underline-offset-4"
            >
              {state.suggestion}
            </button>
            ?
          </p>
          <p className="text-ink-soft mt-1 text-sm">{t.keepEmail}</p>
        </div>
      )}
      <label className="block">
        <span className="font-medium">{t.phone}</span>{" "}
        <span className="text-ink-soft text-sm">({t.optional})</span>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          maxLength={40}
          placeholder="+47 912 34 567"
          defaultValue={v?.phone}
          aria-invalid={state.status === "phoneInvalid" || undefined}
          className={field}
        />
      </label>
      <label className="-mt-2 flex items-start gap-3">
        <input
          name="whatsapp"
          type="checkbox"
          defaultChecked={v?.whatsapp}
          className="accent-ink mt-1 h-5 w-5 shrink-0"
        />
        <span className="text-[0.95rem] leading-relaxed">{t.whatsapp}</span>
      </label>
      <label className="block">
        <span className="font-medium">{t.message}</span>
        <textarea
          name="message"
          required
          rows={6}
          maxLength={5000}
          defaultValue={v?.message}
          className={field}
        />
      </label>
      <label className="flex items-start gap-3">
        <input
          name="consent"
          type="checkbox"
          required
          defaultChecked={v?.consent}
          className="accent-ink mt-1 h-5 w-5 shrink-0"
        />
        <span className="text-[0.95rem] leading-relaxed">
          {t.consent}{" "}
          <Link
            href={`/${locale}/privacy`}
            className="hover:text-accent underline underline-offset-4"
          >
            {t.privacyLink}
          </Link>
        </span>
      </label>

      {problem[state.status] && (
        <p
          role="alert"
          className="border-accent/40 bg-accent/5 text-accent-dark rounded-xl border px-4 py-3"
        >
          {problem[state.status]}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="bg-ink text-paper hover:bg-accent rounded-full px-6 py-3.5 font-medium transition-colors disabled:opacity-60 sm:justify-self-start"
      >
        {pending ? t.sending : t.send}
      </button>
    </form>
  );
}
