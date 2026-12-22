"use client";

import { useEffect, useId, useState } from "react";

const CARD_WIDTH = 288;
const MARGIN = 12;
/** Room the card needs above the link; with less than this it opens below. */
const CARD_SPACE = 190;

type Position = { left: number; top?: number; bottom?: number };

/**
 * A link that leaves the site: opens in a new tab and shows a small preview card on hover or
 * keyboard focus. The card holds our own text only, so nothing is loaded from the other site
 * (no cookies, no tracking) until the visitor clicks.
 */
export function ExternalLink({
  href,
  children,
  title,
  text,
  site,
  newTab,
}: {
  href: string;
  children: React.ReactNode;
  title: string;
  text: string;
  /** Where the link goes, for example "sokaglobal.org". */
  site: string;
  /** "Opens in a new tab", in the visitor's language. */
  newTab: string;
}) {
  const [position, setPosition] = useState<Position | null>(null);
  const id = useId();
  const open = position !== null;

  function show(link: Element) {
    // First line of the link, since an address can wrap over two lines.
    const rect = link.getClientRects()[0];
    if (!rect) return;
    const maxLeft = document.documentElement.clientWidth - CARD_WIDTH - MARGIN;
    const left = Math.max(MARGIN, Math.min(rect.left, maxLeft));
    setPosition(
      rect.top > CARD_SPACE
        ? { left, bottom: window.innerHeight - rect.top }
        : { left, top: link.getBoundingClientRect().bottom },
    );
  }

  useEffect(() => {
    if (!open) return;
    const hide = () => setPosition(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("resize", hide);
    };
  }, [open]);

  return (
    <span onPointerLeave={() => setPosition(null)}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-describedby={open ? id : undefined}
        className="hover:text-accent underline underline-offset-4"
        // Mouse only: on a phone a tap should just open the link.
        onPointerEnter={(e) => e.pointerType === "mouse" && show(e.currentTarget)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && show(e.currentTarget)}
        onBlur={() => setPosition(null)}
      >
        {children} <span aria-hidden="true">↗</span>
        <span className="sr-only"> ({newTab})</span>
      </a>
      {position && (
        // The padding bridges the gap, so the mouse can move from the link onto the card.
        <span
          id={id}
          role="tooltip"
          className="fixed z-50 block py-2"
          style={{ ...position, width: CARD_WIDTH }}
        >
          <span className="border-line bg-card text-ink block rounded-2xl border p-4 text-left text-sm shadow-lg">
            <span className="text-ink-soft block text-xs">{site}</span>
            <span className="mt-1 block font-serif text-base font-semibold">{title}</span>
            <span className="text-ink-soft mt-1 block leading-relaxed">{text}</span>
            <span className="border-line text-accent mt-3 block border-t pt-2 text-xs font-medium">
              ↗ {newTab}
            </span>
          </span>
        </span>
      )}
    </span>
  );
}
