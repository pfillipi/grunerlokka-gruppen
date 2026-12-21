"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavEntry } from "./nav";

type Dropdown = Extract<NavEntry, { groups: unknown[] }>;

/** A menu button that opens a panel of grouped links (desktop). */
export function NavDropdown({ entry }: { entry: Dropdown }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const active = entry.groups.some((g) => g.links.some((l) => l.href === pathname));

  // Close after navigating, on Escape and on a click outside.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={`hover:bg-sand flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.95rem] transition-colors ${
          active ? "bg-ink text-paper hover:bg-ink" : ""
        }`}
      >
        {entry.label}
        <svg
          aria-hidden
          viewBox="0 0 12 12"
          className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      {open && (
        <div
          id={id}
          className="border-line bg-paper absolute top-full left-0 z-50 mt-2 w-80 rounded-2xl border p-3 shadow-lg"
        >
          {entry.groups.map((group, i) => (
            <div key={i} className={i ? "border-line mt-3 border-t pt-3" : ""}>
              {group.heading && (
                <p className="text-ink-soft px-3 pb-1 text-xs font-medium tracking-wide uppercase">
                  {group.heading}
                </p>
              )}
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={link.href === pathname ? "page" : undefined}
                      className="hover:bg-sand aria-[current=page]:text-accent block rounded-xl px-3 py-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
