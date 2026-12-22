"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({
  href,
  children,
  className = "",
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`hover:bg-sand aria-[current=page]:bg-ink aria-[current=page]:text-paper rounded-full px-3.5 py-2 transition-colors ${className || "text-[0.95rem]"}`}
    >
      {children}
    </Link>
  );
}
