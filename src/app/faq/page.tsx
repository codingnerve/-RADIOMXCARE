import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CallBanner } from "@/components/sections/CallBanner";
import { Accordion } from "@/components/ui/Accordion";
import { CallButton } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { ALL_FAQS, FAQ_CATEGORIES } from "@/data/faqs";
import { buildMetadata, faqLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Satellite Radio Support FAQ",
  description:
    "Answers to common questions about satellite radio activation, missing channels, signal problems and subscriptions, plus how to contact RadioMXCare.",
  path: "/faq",
  keywords: [
    "satellite radio activation assistance",
    "missing satellite radio channels",
    "satellite radio signal problems",
    "satellite radio subscription assistance",
  ],
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        tone="light"
        eyebrow="Frequently asked questions"
        title="Answers Before You Even Have to Ask."
        lead="Browse by topic. If you cannot find what you are looking for, call us and we will talk it through."
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        actions={<CallButton variant="call" size="xl" label="Call" />}
      />

      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="FAQ categories" className="min-w-0 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-signal-600">Topics</p>
              <ul className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:divide-y lg:divide-line lg:overflow-visible lg:border-y lg:border-line lg:pb-0">
                {FAQ_CATEGORIES.map((c, i) => (
                  <li key={c.id} className="shrink-0">
                    <a
                      href={`#${c.id}`}
                      className="group flex min-h-11 items-center gap-3 border border-line px-4 py-2 font-display text-[0.9375rem] font-semibold text-navy-950 transition-colors hover:border-signal-500 hover:text-signal-600 lg:border-0 lg:px-0 lg:py-3"
                    >
                      <span className="tnum hidden text-xs font-bold text-signal-500 lg:inline">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {c.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="space-y-16 lg:col-span-9 lg:space-y-20">
            {FAQ_CATEGORIES.map((c, i) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`}>
                <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 id={`${c.id}-title`} className="display-md">
                    {c.title}
                  </h2>
                  <p className="text-[0.9375rem] text-body">{c.blurb}</p>
                </div>
                <Accordion items={c.items} idPrefix={`faq-${c.id}`} defaultOpen={i === 0 ? 0 : -1} />
              </section>
            ))}
          </div>
        </div>
      </div>

      <CallBanner
        id="faq-cta"
        heading="Still have a question?"
        description="Call RadioMXCare and ask us directly. We are happy to talk it through."
      />
      <JsonLd data={faqLd(ALL_FAQS)} />
    </>
  );
}
