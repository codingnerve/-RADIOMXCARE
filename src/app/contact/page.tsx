import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { CallButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE } from "@/data/site";
import { IMAGES } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Contact RadioMXCare",
  description:
    "Contact RadioMXCare for car satellite radio support. Call (866) 320-0078, email support@radiomxcare.com, or send us a message using the contact form.",
  path: "/contact",
  keywords: ["car radio customer support", "satellite radio support phone number"],
});

const contactLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact RadioMXCare",
  url: absoluteUrl("/contact"),
  mainEntity: { "@id": `${SITE.url}/#organization` },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's Talk About Your Radio."
        lead="The quickest way to get help is to call. Prefer to write? Email us or use the form, and we will respond."
        crumbs={[{ name: "Contact", path: "/contact" }]}
        image={IMAGES.contactWindow}
        imageAlt="View through a car window of a mountain range, with the side mirror in the foreground"
        imagePosition="50% 50%"
        actions={<CallButton variant="call-dark" size="xl" label="Call" />}
      />

      <section aria-labelledby="contact-options" className="bg-white py-16 sm:py-20 lg:py-28">
        <h2 id="contact-options" className="sr-only">
          Ways to contact RadioMXCare
        </h2>
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-5">
            <Reveal>
              <div className="on-dark relative overflow-hidden bg-navy-950 p-7 text-white sm:p-9">
                <div aria-hidden className="absolute inset-x-0 bottom-0 text-signal-300">
                  <div className="ruler-lg" />
                </div>
                <p className="eyebrow flex items-center gap-2 text-cyan-400">
                  <Phone aria-hidden className="h-4 w-4" /> Phone support
                </p>
                <a
                  href={SITE.phone.href}
                  className="tnum mt-4 block font-display text-[2.25rem] font-extrabold leading-none tracking-[-0.04em] text-amber transition-colors hover:text-white sm:text-5xl"
                  aria-label={`Call ${SITE.phone.display}`}
                >
                  {SITE.phone.display}
                </a>
                <p className="mt-5 pb-8 text-muted-on-dark">
                  Call and tell us what your radio is doing. On a mobile phone, tap the number to
                  call.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="border border-line p-7 sm:p-9">
                <p className="eyebrow flex items-center gap-2 text-signal-600">
                  <Mail aria-hidden className="h-4 w-4" /> Email support
                </p>
                <a
                  href={SITE.email.href}
                  className="mt-4 block break-all font-display text-xl font-extrabold tracking-[-0.02em] text-navy-950 underline decoration-signal-500 decoration-2 underline-offset-[6px] transition-colors hover:text-signal-600 sm:text-2xl"
                >
                  {SITE.email.address}
                </a>
                <p className="mt-4 text-[0.9375rem]">
                  Include a short description of the issue and, if you would like a call back, your
                  phone number.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="text-[0.9375rem]">
                Looking for answers first? Visit our{" "}
                <Link href="/faq" className="font-semibold text-signal-600 underline underline-offset-4 hover:text-navy-950">
                  FAQ
                </Link>{" "}
                or see{" "}
                <Link href="/how-it-works" className="font-semibold text-signal-600 underline underline-offset-4 hover:text-navy-950">
                  how our support works
                </Link>
                .
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative border border-line bg-mist p-6 sm:p-10">
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-navy-950">
                Send us a message
              </h3>
              <p className="mb-8 mt-2">Fields marked * are required.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
      <JsonLd data={contactLd} />
    </>
  );
}
