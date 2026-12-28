import Link from "next/link";
import type { ReactNode } from "react";

const sizes = {
  sm: "h-[33px] w-[127px] text-[15px] lg:text-lg",
  md: "h-[35px] text-[15px] lg:text-lg",
  lg: "h-[35px] text-[15px] lg:text-xl",
};

const variants = {
  solid:
    "bg-accent px-[31.5px] text-foreground focus-visible:outline-background",
  outline:
    "px-[20.5px] text-background ring-2 ring-accent ring-inset focus-visible:outline-background",
  outlineDark:
    "px-[35.5px] text-foreground ring-2 ring-accent ring-inset focus-visible:outline-primary",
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
      className={`inline-flex items-center justify-center rounded-full font-sans whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${sizes[size]} ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
