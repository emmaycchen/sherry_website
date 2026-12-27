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
  const isCurrentPage = usePathname() === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isCurrentPage ? "page" : undefined}
      className="font-sans text-lg whitespace-nowrap text-background transition-colors hover:text-accent aria-[current=page]:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
    >
      {children}
    </Link>
  );
}
