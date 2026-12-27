import Link from "next/link";
import type { ReactNode } from "react";

const sizes = {
  sm: "h-[33px] w-[127px] text-[15px] lg:text-lg",
  md: "h-[35px] text-[15px] lg:text-lg",
};

const variants = {
  solid: "bg-accent px-[31.5px] text-foreground",
  outline: "px-[20.5px] text-background ring-2 ring-accent ring-inset",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  size?: keyof typeof sizes;
  variant?: keyof typeof variants;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  children,
  size = "md",
  variant = "solid",
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full font-sans whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background ${sizes[size]} ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
