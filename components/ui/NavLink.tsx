"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  onClick?: () => void;
};

export function NavLink({ href, children, onClick }: NavLinkProps) {
  const pathname = usePathname();
  const isCurrentPage = pathname === href;
  // Pages below a service, such as /food-tour/intro, count as that service.
  const isCurrentSection = isCurrentPage || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isCurrentPage ? "page" : undefined}
      className={`font-sans text-lg whitespace-nowrap transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background ${isCurrentSection ? "text-accent" : "text-background"}`}
    >
      {children}
    </Link>
  );
}
