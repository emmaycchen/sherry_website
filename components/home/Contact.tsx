import Image from "next/image";
import { Suspense } from "react";
import { ContactForm } from "@/components/home/ContactForm";

export function Contact() {
  return (
    <section id="contact" className="overflow-x-clip bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[124px] lg:pb-[158px]">
        <h2 className="ml-auto max-w-[1296px] text-right text-[40px] leading-[1.2] lg:text-[64px] lg:leading-[1.333]">
          Hopefully after getting to know me, you’re here to reach out. I look
          forward to hearing from you!
        </h2>
        <div className="mt-16 flex items-center gap-[34px] lg:mt-[135px]">
          <h3 className="shrink-0 text-base leading-[21px] font-semibold">
            GET IN TOUCH
          </h3>
          <div className="h-0.5 w-screen shrink-0 bg-border" />
        </div>
        <div className="mt-12 grid gap-12 lg:mt-[84px] lg:grid-cols-[minmax(0,416px)_minmax(0,661px)] lg:gap-x-16 xl:gap-x-[133px]">
          <div>
            <div className="relative aspect-[416/516] w-full max-w-[416px] overflow-hidden rounded-[20px]">
              <Image
                src="/img/contact.jpg"
                alt="Hiker with a backpack walking a narrow trail through lush green forest"
                fill
                sizes="416px"
                className="object-cover"
              />
            </div>
            <p className="mt-8 text-[15px] leading-5 lg:mt-[47px]">Contact</p>
            <a
              href="mailto:sherrychang318@gmail.com"
              className="text-xl leading-8 font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-2xl sm:leading-8"
            >
              sherrychang318@gmail.com
            </a>
          </div>
          {/* The form reads the URL, which is only known in the browser. */}
          <Suspense fallback={<div className="min-h-[600px]" />}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
