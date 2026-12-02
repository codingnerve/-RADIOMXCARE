import { Reveal } from "@/components/ui/Reveal";
import { ProcessDial } from "./ProcessDial";
import { CallButton } from "@/components/ui/Button";

export function HowItWorksSection() {
  return (
    <section aria-labelledby="how-heading" className="relative bg-white pb-20 pt-6 sm:pb-24 lg:pb-32 lg:pt-10">
      <div className="shell">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-signal-600">How it works</p>
            <h2 id="how-heading" className="display-lg mt-4">
              From Static to Sorted in Three&nbsp;Steps.
            </h2>
          </div>
          <p className="lede max-w-md lg:col-span-5 lg:justify-self-end">
            No forms to fill in first. No account needed to start. Just a conversation about your
            radio.
          </p>
        </Reveal>

        <div className="mt-14 lg:mt-20">
          <ProcessDial />
        </div>

        <Reveal className="mt-14 flex flex-col items-start gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg font-bold text-navy-950">Ready when you are.</p>
          <CallButton variant="call" size="lg" label="Call" />
        </Reveal>
      </div>
    </section>
  );
}
