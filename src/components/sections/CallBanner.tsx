import Image from "next/image";
import { Phone } from "lucide-react";
import { EmailLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/data/site";
import { IMAGES } from "@/lib/images";

type Props = {
  heading?: string;
  description?: string;
  id?: string;
};

/** The big, dark, full-width call to action. The phone button is deliberately the loudest element. */
export function CallBanner({
  heading = "Let’s Get Your Radio Back on Track.",
  description = "Have questions about your satellite radio? Connect with our customer support team.",
  id = "cta-heading",
}: Props) {
  return (
    <section
      aria-labelledby={id}
      className="on-dark edge-slant-bottom relative isolate overflow-hidden bg-ink pb-28 pt-24 text-white sm:pt-28 lg:pb-40 lg:pt-36"
    >
      <Image
        src={IMAGES.ctaNight}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[50%_40%] [filter:brightness(1.25)]"
        placeholder="blur"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/65 to-ink/10" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 text-white">
        <div className="ruler-lg" style={{ transform: "scaleY(-1)" }} />
      </div>

      <div className="shell">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-cyan-400">Talk to a person</p>
          <h2 id={id} className="display-lg mt-5 text-white sm:text-[3.25rem] lg:text-[4rem]">
            {heading}
          </h2>
          <p className="lede mt-6 max-w-xl text-muted-on-dark">{description}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col items-start gap-6 lg:mt-12">
          <a
            href={SITE.phone.href}
            aria-label={`Call ${SITE.phone.display}`}
            className="group relative inline-flex w-full items-center gap-4 bg-amber px-6 py-5 text-navy-950 shadow-call transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#ffc46b] hover:shadow-[0_18px_44px_-10px_rgba(255,181,71,0.75)] active:translate-y-px sm:w-auto sm:gap-5 sm:px-9 sm:py-6"
          >
            <span className="relative grid h-12 w-12 shrink-0 place-items-center bg-navy-950 text-amber sm:h-14 sm:w-14">
              <span
                aria-hidden
                className="absolute inset-0 border border-amber"
                style={{ animation: "ping-ring 2.6s ease-out infinite" }}
              />
              <Phone aria-hidden className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.4} />
            </span>
            <span className="flex flex-col text-left">
              <span className="eyebrow text-navy-950/70">Call now</span>
              <span className="tnum font-display text-[1.75rem] font-extrabold leading-none tracking-[-0.035em] sm:text-[2.5rem] lg:text-5xl">
                {SITE.phone.display}
              </span>
            </span>
          </a>

          <div className="flex items-center gap-3 text-[0.9375rem] text-muted-on-dark">
            <span>Prefer email?</span>
            <EmailLink tone="dark" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
