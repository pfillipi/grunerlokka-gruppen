"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NavLink } from "./NavLink";

export function MobileMenu({
  items,
  locale,
  labels,
}: {
  items: { href: string; label: string }[];
  locale: Locale;
  labels: { menu: string; close: string; language: string };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu after navigating (including a language switch), and on Escape.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="shrink-0 lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="border-line flex h-11 items-center gap-2 rounded-full border px-4 text-[0.95rem] whitespace-nowrap"
      >
        <span>{open ? labels.close : labels.menu}</span>
        <svg aria-hidden className="h-4 w-4" viewBox="0 0 16 16" fill="none">
          {open ? (
            <path
              d="M3 3l10 10M13 3L3 13"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M2 4h12M2 8h12M2 12h12"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="bg-paper fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto px-5 pt-4 pb-10"
        >
          <nav aria-label={labels.menu} className="flex flex-col gap-1">
            {items.map((item) => (
              <NavLink key={item.href} href={item.href} className="px-4 py-3.5 font-serif text-2xl">
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="border-line mt-8 border-t pt-6">
            <LanguageSwitcher locale={locale} label={labels.language} className="ml-0" />
          </div>
        </div>
      )}
    </div>
  );
}
