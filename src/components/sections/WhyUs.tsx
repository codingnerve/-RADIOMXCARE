import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";

const PRINCIPLES = [
  {
    title: "Easy access to support",
    body: "A clearly displayed phone number and a dedicated email address, so you always know where to turn when the radio goes quiet.",
  },
  {
    title: "Clear communication",
    body: "Plain language, no jargon. We explain what the message on your display likely means and what your options are.",
  },
  {
    title: "Convenient telephone assistance",
    body: "Talking it through is often easier than typing it out. Describe what you see and hear, and we guide you from there.",
  },
  {
    title: "Help understanding common radio issues",
    body: "Activation, signal, channel and subscription questions come up often. We help you recognize which one you are dealing with.",
  },
  {
    title: "Customer-focused guidance",
    body: "We start with your situation, not a script. And if something is outside what we can help with, we say so and point you onward.",
  },
];

export function WhyUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="on-dark edge-slant-bottom-rev relative isolate overflow-hidden bg-navy-950 pb-28 pt-20 text-white sm:pt-24 lg:pb-40 lg:pt-28"
    >
      <div className="bg-grid-dark absolute inset-0 -z-10 opacity-40" aria-hidden />
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5 [&>div]:h-full">
          <div className="relative h-full pb-5">
            <div className="relative aspect-[5/4] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[36rem]">
              <Image
                src={IMAGES.consoleControls}
                alt="Close-up of a modern car's center console with a rotary controller and driving-mode buttons"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                placeholder="blur"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 flex items-center gap-4 bg-signal-600 px-5 py-4 sm:left-auto sm:right-[-1.25rem] sm:max-w-xs">
              <span aria-hidden className="h-10 w-px bg-white/40" />
              <p className="font-display text-[0.9375rem] font-bold leading-snug text-white">
                One conversation. A clearer idea of what to do next.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-4">
          <Reveal>
            <p className="eyebrow text-cyan-400">Why RadioMXCare</p>
            <h2 id="why-heading" className="display-lg mt-4 text-white">
              Support That Understands Your&nbsp;Drive.
            </h2>
            <p className="lede mt-6 max-w-xl text-muted-on-dark">
              Satellite radio problems rarely arrive at a convenient moment. We keep our approach
              simple: be easy to reach, explain things clearly, and treat your question as the
              important one.
            </p>
          </Reveal>

          <ol className="mt-12 divide-y divide-white/12 border-y border-white/12">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.05} className="group grid grid-cols-[2.75rem_1fr] gap-x-4 py-6 sm:grid-cols-[4rem_1fr_1.35fr] sm:gap-x-6 sm:py-7">
                <span className="tnum font-display text-sm font-bold text-signal-300 sm:pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.015em] text-white transition-colors group-hover:text-cyan-400 sm:text-xl">
                  {p.title}
                </h3>
                <p className="col-start-2 mt-2 text-[0.9375rem] leading-relaxed text-muted-on-dark sm:col-start-3 sm:mt-0">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
