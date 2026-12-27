import Image from "next/image";
import Link from "next/link";
import { contactEmail, serviceLinks } from "@/lib/links";

const linkColumns = [
  serviceLinks,
  [
    { label: "About", href: "/#about" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "FAQ", href: "/faq" },
  ],
];

const contactLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/sherrychang318/",
    icon: { src: "/icon/footer-instagram.svg", width: 28, height: 28 },
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/886975724127",
    icon: { src: "/icon/footer-whatsapp.svg", width: 29, height: 29 },
  },
  {
    label: "Email",
    href: `mailto:${contactEmail}`,
    icon: { src: "/icon/footer-email.svg", width: 28, height: 22 },
  },
];

export function Footer() {
  return (
    <footer className="bg-primary text-background">
      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-10 px-6 pt-12 pb-4 lg:h-[318px] lg:flex-row lg:justify-between lg:gap-0 lg:px-[71px] lg:py-0">
        <div className="w-fit lg:pt-[111px]">
          <ul className="flex h-[30px] items-center justify-end gap-6 pr-2.5">
            {contactLinks.map(({ label, href, icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("https") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="-m-2 block p-2 focus-visible:outline-2 focus-visible:outline-background"
                >
                  <Image {...icon} alt="" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-[19px] font-subtitle text-[min(11.5vw,110px)] leading-[1.2] font-semibold whitespace-nowrap lg:text-[min(7.64vw,110px)]">
            SHERRY CHANG
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-[133px_auto] content-start justify-start lg:w-[250px] lg:pt-[100px] xl:w-[329px]"
        >
          {linkColumns.map((links) => (
            <ul key={links[0].label} className="grid gap-[19px]">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="block w-fit font-subtitle text-xl leading-[27px] font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>
        <p className="flex items-center font-sans text-xs lg:absolute lg:bottom-[15px] lg:left-[71px]">
          <Image
            src="/icon/copyright.svg"
            alt="©"
            width={12.08}
            height={12.08}
            className="mr-[3px]"
          />
          2026 Sherry Chang
        </p>
      </div>
    </footer>
  );
}
