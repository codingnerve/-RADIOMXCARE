import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HOME_FAQS } from "@/data/faqs";
import { PhoneText } from "@/components/ui/Button";

export function FaqPreview() {
  return (
    <section aria-labelledby="faq-heading" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-signal-600">FAQ</p>
          <h2 id="faq-heading" className="display-lg mt-4">
            Quick Answers, Straight&nbsp;Up.
          </h2>
          <p className="mt-5 max-w-sm">
            The questions we hear most often. Do not see yours? Call{" "}
            <PhoneText /> and ask us directly.
          </p>
          <div className="mt-8">
            <ButtonLink href="/faq" variant="outline" size="lg" arrow>
              All questions
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <Accordion items={HOME_FAQS} defaultOpen={0} idPrefix="home-faq" />
        </Reveal>
      </div>
    </section>
  );
}
