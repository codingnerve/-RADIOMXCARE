import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { getService } from "@/data/services";
import { SERVICE_ICONS } from "@/components/ui/ServiceIcons";
import { ServiceArt } from "@/components/ui/ServiceArt";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink, CallButton, EmailLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "./PageHero";
import { CallBanner } from "./CallBanner";
import { SITE } from "@/data/site";
import { faqLd, serviceLd } from "@/lib/seo";
import type { ServiceSlug } from "@/types";

export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const service = getService(slug);
  const Icon = SERVICE_ICONS[slug];
  const path = `/services/${slug}`;

  return (
    <>
      <PageHero
        eyebrow={`Support service ${service.index}`}
        title={service.title}
        lead={service.lead}
        index={service.index}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.navTitle, path },
        ]}
        image={service.image}
        imageAlt={service.imageAlt}
        actions={
          <>
            <CallButton variant="call-dark" size="xl" label="Call" />
            <ButtonLink href="/contact" variant="outline-light" size="xl">
              Send a message
            </ButtonLink>
          </>
        }
        overlay={
          <ServiceArt
            slug={slug}
            className="pointer-events-none absolute bottom-0 right-0 hidden h-72 w-72 text-white/80 mix-blend-screen sm:block lg:h-80 lg:w-80"
          />
        }
      />

      {/* About this service */}
      <section aria-labelledby="about-service" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center border border-navy-950/15 text-signal-600">
                <Icon className="h-7 w-7" />
              </span>
              <p className="eyebrow text-signal-600">About this service</p>
            </div>
            <h2 id="about-service" className="display-md mt-6">
              What {service.title.toLowerCase()} support means
            </h2>
            <div className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed">
              {service.description.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <aside
              aria-label="Contact RadioMXCare about this service"
              className="on-dark relative overflow-hidden bg-navy-950 p-7 text-white sm:p-9"
            >
              <div aria-hidden className="absolute inset-x-0 bottom-0 text-signal-300">
                <div className="ruler-lg" />
              </div>
              <p className="eyebrow text-cyan-400">Talk it through</p>
              <p className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-[-0.025em] text-white">
                Questions about {service.title.toLowerCase()}? Call us.
              </p>
              <a
                href={SITE.phone.href}
                className="tnum group mt-6 flex items-center gap-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-amber transition-colors hover:text-white"
                aria-label={`Call ${SITE.phone.display}`}
              >
                <Phone aria-hidden className="h-6 w-6" strokeWidth={2.4} />
                {SITE.phone.display}
              </a>
              <p className="mt-5 pb-8 text-[0.9375rem] text-muted-on-dark">
                Or email <EmailLink tone="dark" withIcon={false} className="inline" />
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Common concerns */}
      <section aria-labelledby="concerns-heading" className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-signal-600">Common customer concerns</p>
            <h2 id="concerns-heading" className="display-md mt-4">
              Does any of this sound familiar?
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
            {service.concerns.map((c, i) => (
              <Reveal as="li" key={c.title} delay={(i % 2) * 0.06} className="bg-white p-7 sm:p-9">
                <span className="tnum font-display text-sm font-bold text-signal-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.015em] text-navy-950">
                  {c.title}
                </h3>
                <p className="mt-2">{c.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* How we assist */}
      <section aria-labelledby="assist-heading" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-signal-600">How RadioMXCare can assist</p>
            <h2 id="assist-heading" className="display-md mt-4">
              What happens when you call
            </h2>
            <p className="mt-5 max-w-sm">
              We keep it practical and honest. Here is how we typically help with{" "}
              {service.title.toLowerCase()} questions.
            </p>
          </Reveal>
          <ol className="divide-y divide-line border-y border-line lg:col-span-8">
            {service.assist.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.06} className="grid gap-2 py-7 sm:grid-cols-[5rem_1fr_1.2fr] sm:gap-6">
                <span
                  aria-hidden
                  className="tnum font-display text-4xl font-extrabold leading-none tracking-[-0.05em] text-transparent"
                  style={{ WebkitTextStroke: "1.25px #1e63ff" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-navy-950">{a.title}</h3>
                <p>{a.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="service-faq" className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-signal-600">Relevant FAQ</p>
            <h2 id="service-faq" className="display-md mt-4">
              {service.title}: quick answers
            </h2>
            <div className="mt-8">
              <ButtonLink href="/faq" variant="outline" size="md" arrow>
                Browse all FAQs
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <Accordion items={service.faqs} defaultOpen={0} idPrefix={`faq-${slug}`} />
          </Reveal>
        </div>
      </section>

      <CallBanner
        id={`cta-${slug}`}
        heading={`Need help with ${service.title.toLowerCase()}?`}
        description="Call the RadioMXCare support team and tell us what you are experiencing. We will take it from there."
      />

      {/* Related services */}
      <section aria-labelledby="related-heading" className="bg-white py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-signal-600">Related services</p>
            <h2 id="related-heading" className="display-md mt-4">
              You might also need
            </h2>
          </Reveal>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {service.related.map((r, i) => {
              const rel = getService(r);
              const RelIcon = SERVICE_ICONS[r];
              return (
                <Reveal as="li" key={r} delay={i * 0.05}>
                  <Link
                    href={`/services/${r}`}
                    className="group grid min-h-20 grid-cols-[auto_1fr_auto] items-center gap-5 py-5 sm:grid-cols-[auto_16rem_1fr_auto] sm:gap-8"
                  >
                    <RelIcon className="h-8 w-8 text-signal-600" />
                    <span className="font-display text-xl font-bold tracking-[-0.015em] text-navy-950 transition-colors group-hover:text-signal-600">
                      {rel.title}
                    </span>
                    <span className="hidden sm:block">{rel.short}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="h-5 w-5 text-navy-950 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <JsonLd
        data={[serviceLd(service.title, service.metaDescription, path), faqLd(service.faqs)]}
      />
    </>
  );
}
