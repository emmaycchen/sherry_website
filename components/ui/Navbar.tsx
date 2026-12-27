import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { NavLink } from "@/components/ui/NavLink";
import { StickyHeader } from "@/components/ui/StickyHeader";
import { serviceLinks } from "@/lib/links";

const contactHref = "/#contact";

export function Navbar() {
  return (
    <StickyHeader>
      <nav
        aria-label="Main"
        className="mx-auto flex h-[75px] max-w-[1440px] items-center justify-between px-6 lg:px-[71px]"
      >
        <Link
          href="/"
          className="text-[30px] leading-normal whitespace-nowrap text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
        >
          Sherry Chang
        </Link>
        <div className="hidden items-center gap-[66px] lg:flex">
          <ul className="flex items-center gap-[37px]">
            {serviceLinks.map(({ label, href }) => (
              <li key={href}>
                <NavLink href={href}>{label}</NavLink>
              </li>
            ))}
          </ul>
          <ButtonLink size="sm" href={contactHref}>Contact</ButtonLink>
        </div>
        <MobileMenu links={serviceLinks} contactHref={contactHref} />
      </nav>
    </StickyHeader>
  );
}
