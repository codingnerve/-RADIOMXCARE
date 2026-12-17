import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CallBanner } from "@/components/sections/CallBanner";
import { ButtonLink, CallButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICE_ICONS } from "@/components/ui/ServiceIcons";
import { ServiceArt } from "@/components/ui/ServiceArt";
import { JsonLd } from "@/components/ui/JsonLd";
import { GENERAL_SUPPORT, SERVICES } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Car Satellite Radio Support Services",
  description:
    "Explore RadioMXCare support services: satellite radio activation, signal and reception help, missing channels, subscription assistance and radio troubleshooting. Call (866) 320-0078.",
  path: "/services",
  keywords: [
    "car satellite radio support",
    "satellite radio troubleshooting",
    "car radio customer support",
  ],
});

const itemListLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.title,
    url: absoluteUrl(`/services/${s.slug}`),
  })),
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        tone="light"
        eyebrow="Our services"
        title="Every Kind of Satellite Radio Question, One Phone Number."
        lead="From the first activation to a signal that keeps dropping, here is how RadioMXCare helps drivers get back to listening."
        crumbs={[{ name: "Services", path: "/services" }]}
        actions={<CallButton variant="call" size="xl" label="Call" />}
      />

      {SERVICES.map((s, i) => {
        const Icon = SERVICE_ICONS[s.slug];
        const flip = i % 2 === 1;
        return (
          <section
            key={s.slug}
            aria-labelledby={`svc-${s.slug}`}
            className={cn("py-16 sm:py-20 lg:py-24", i % 2 === 0 ? "bg-white" : "bg-mist")}
          >
            <div className="shell grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className={cn("lg:col-span-6", flip && "lg:order-2")}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover"
                    placeholder="blur"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-navy-950/70 via-navy-950/10 to-transparent" />
                  <ServiceArt
                    slug={s.slug}
                    className="pointer-events-none absolute -bottom-6 -right-6 h-56 w-56 text-white/80 mix-blend-screen"
                  />
                  <span
                    aria-hidden
                    className="tnum absolute left-5 top-3 font-display text-[5rem] font-extrabold leading-none tracking-[-0.06em] text-transparent"
                    style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.85)" }}
                  >
                    {s.index}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-6">
                <div className="flex items-center gap-3 text-signal-600">
                  <Icon className="h-8 w-8" />
                  <p className="eyebrow">Service {s.index}</p>
                </div>
                <h2 id={`svc-${s.slug}`} className="display-md mt-4">
                  {s.title}
                </h2>
                <p className="mt-4 max-w-lg text-[1.0625rem] leading-relaxed">{s.description[0]}</p>
                <ul className="mt-6 space-y-2.5">
                  {s.concerns.slice(0, 3).map((c) => (
                    <li key={c.title} className="flex items-start gap-3">
                      <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-signal-500" strokeWidth={3} />
                      <span className="text-navy-950">{c.title}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={`/services/${s.slug}`} variant="navy" size="lg" arrow>
                    Explore {s.navTitle}
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* General support: closing row */}
      <section aria-labelledby="general-support" className="bg-signal-600 py-16 text-white sm:py-20">
        <div className="on-dark shell grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-white/80">And everything else</p>
            <h2 id="general-support" className="display-md mt-3 text-white">
              {GENERAL_SUPPORT.title}
            </h2>
            <p className="mt-4 max-w-xl text-white/90">{GENERAL_SUPPORT.description}</p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <CallButton variant="call-dark" size="xl" label="Call" />
          </Reveal>
        </div>
      </section>

      <CallBanner id="services-cta" />
      <JsonLd data={itemListLd} />
    </>
  );
}
