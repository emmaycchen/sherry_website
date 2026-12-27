import Image from "next/image";
import Link from "next/link";
import type { Ref } from "react";
import { ServiceDivider } from "@/components/home/ServiceDivider";
import { CollapsiblePanel } from "@/components/ui/CollapsiblePanel";

export type Service = {
  name: string;
  href: string;
  tagline: string;
  description: string;
  bestFor: string;
  includes: string;
  image: { src: string; alt: string; position?: "top" | "center" };
};

type ServiceItemProps = {
  service: Service;
  isOpen: boolean;
  onToggle: () => void;
  onSettled: () => void;
  ref: Ref<HTMLDivElement>;
};

export function ServiceItem({
  service,
  isOpen,
  onToggle,
  onSettled,
  ref,
}: ServiceItemProps) {
  const { name, href, tagline, description, bestFor, includes, image } =
    service;
  const panelId = `service-${href.slice(1)}`;

  return (
    <div
      ref={ref}
      className="grid pb-10 lg:grid-cols-[minmax(0,871px)_328px] lg:grid-rows-[auto_auto_1fr] lg:justify-between lg:gap-x-16"
    >
      <ServiceDivider />
      <h3 className="pt-[26px] text-[32px] leading-[43px]">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-primary"
        >
          {name}
        </button>
      </h3>
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:-mb-4 lg:pt-[37px]">
        <CollapsiblePanel isOpen={isOpen}>
          <div className="pt-6 lg:pt-0">
            <div className="relative aspect-[328/360] w-full max-w-[328px] overflow-hidden rounded-[20px]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="328px"
                className={`object-cover ${image.position === "top" ? "object-top" : "object-center"}`}
              />
            </div>
          </div>
        </CollapsiblePanel>
      </div>
      <div className="leading-[25px]">
        <CollapsiblePanel id={panelId} isOpen={isOpen} onSettled={onSettled}>
          <p className="pt-8 lg:pt-[31px]">
            <strong>{tagline}</strong> {description}
          </p>
          <ul className="mt-[19px] list-disc pl-[27px] lg:mt-11">
            <li>
              <strong>Best for:</strong> {bestFor}
            </li>
            <li>
              <strong>Includes:</strong> {includes}
            </li>
          </ul>
          <Link
            href={href}
            className="mt-9 inline-flex items-center lg:mt-[62px] gap-[5px] font-subtitle font-semibold text-accent underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          >
            Learn About {name}
            <Image
              src="/icon/arrow-right.svg"
              alt=""
              width={17.5}
              height={11.25}
            />
          </Link>
        </CollapsiblePanel>
      </div>
    </div>
  );
}
