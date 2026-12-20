"use client";

import { usePathname, useRouter } from "next/navigation";
import { localeNames, locales, type Locale } from "@/i18n/config";

/** Switches language while staying on the same page. */
export function LanguageSwitcher({
  locale,
  label,
  className = "",
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <label className={`relative ml-2 inline-flex items-center ${className}`}>
      <span className="sr-only">{label}</span>
      <select
        value={locale}
        onChange={(e) => {
          const rest = pathname.split("/").slice(2).join("/");
          router.push(`/${e.target.value}${rest ? `/${rest}` : ""}`);
        }}
        className="border-line bg-paper hover:bg-sand cursor-pointer appearance-none rounded-full border py-2 pr-8 pl-3.5 text-[0.95rem]"
      >
        {locales.map((l) => (
          <option key={l} value={l} lang={l === "no" ? "nb" : l}>
            {localeNames[l]}
          </option>
        ))}
      </select>
      <svg
        aria-hidden
        className="pointer-events-none absolute right-3 h-3 w-3"
        viewBox="0 0 12 12"
        fill="none"
      >
        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </label>
  );
}
