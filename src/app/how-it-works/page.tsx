import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessDial } from "@/components/sections/ProcessDial";
import { CallBanner } from "@/components/sections/CallBanner";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink, CallButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { HOME_FAQS } from "@/data/faqs";
import { IMAGES } from "@/lib/images";
import { buildMetadata, faqLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "How Satellite Radio Support Works",
  description:
    "See how RadioMXCare helps: call our support number, explain your satellite radio issue, and get guidance on the appropriate next steps.",
  path: "/how-it-works",
  keywords: ["satellite radio support", "car satellite radio help"],
});

const READY = [
  "Your vehicle nearby, so you can read the radio display (not required)",
  "The make, model and year of the vehicle, if you know them",
  "Your radio ID, if you can find it (we can help you look)",
  "A short description of what you see and hear, and when it started",
];

const CAN = [
  "Explain what a message or symptom most likely means",
  "Talk through activation, reception, channel and subscription questions",
  "Suggest safe checks you can try while parked",
  "Point you to the right next step and the right party to contact",
];

const CANNOT = [
  "Repair or replace radios, antennas or wiring",
  "Take payments or sell subscriptions through this website",
  "Access or change your account with a provider",
  "Promise a particular outcome or timeframe",
];

export default function HowItWorksPage() {
  const faqs = HOME_FAQS.slice(0, 3);
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="Getting Help Is as Simple as a Phone Call."
        lead="Three steps from a puzzling display to a clear idea of what to do next. No forms to fill in first."
        crumbs={[{ name: "How It Works", path: "/how-it-works" }]}
        image={IMAGES.processGauges}
        imageAlt="Close-up of a glowing blue digital instrument cluster in a dark car at night"
        imagePosition="50% 50%"
        actions={
          <>
            <CallButton variant="call-dark" size="xl" label="Call" />
            <ButtonLink href="/contact" variant="outline-light" size="xl">
              Email us instead
            </ButtonLink>
          </>
        }
      />

      <section aria-labelledby="steps-heading" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-signal-600">The process</p>
            <h2 id="steps-heading" className="display-lg mt-4">
              Three steps. One conversation.
            </h2>
          </Reveal>
          <div className="mt-14 lg:mt-20">
            <ProcessDial detailed />
          </div>
        </div>
      </section>

      <section aria-labelledby="ready-heading" className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-signal-600">Before you call</p>
            <h2 id="ready-heading" className="display-md mt-4">
              Helpful to have, never required.
            </h2>
            <p className="mt-5 max-w-sm">
              You do not need to prepare anything to call us. If you have a minute, these details
              can make the conversation quicker.
            </p>
          </Reveal>
          <ul className="divide-y divide-line border-y border-line lg:col-span-7">
            {READY.map((r, i) => (
              <Reveal as="li" key={r} delay={i * 0.05} className="flex items-start gap-4 py-5">
                <span className="tnum mt-0.5 font-display text-sm font-bold text-signal-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[1.0625rem] text-navy-950">{r}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="scope-heading" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-signal-600">Clear expectations</p>
            <h2 id="scope-heading" className="display-md mt-4">
              What we can and cannot do.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal className="border border-line p-7 sm:p-9">
              <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-navy-950">We can</h3>
              <ul className="mt-5 space-y-3.5">
                {CAN.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <Check aria-hidden className="mt-1 h-5 w-5 shrink-0 text-signal-500" strokeWidth={2.8} />
                    <span className="text-navy-950">{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08} className="bg-mist p-7 sm:p-9">
              <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-navy-950">We cannot</h3>
              <ul className="mt-5 space-y-3.5">
                {CANNOT.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <Minus aria-hidden className="mt-1 h-5 w-5 shrink-0 text-body" strokeWidth={2.8} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="hiw-faq" className="bg-mist py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-signal-600">Quick answers</p>
            <h2 id="hiw-faq" className="display-md mt-4">
              Still wondering?
            </h2>
            <div className="mt-8">
              <ButtonLink href="/faq" variant="outline" size="md" arrow>
                All FAQs
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <Accordion items={faqs} idPrefix="hiw" />
          </Reveal>
        </div>
      </section>

      <CallBanner id="hiw-cta" />
      <JsonLd data={faqLd(faqs)} />
    </>
  );
}
