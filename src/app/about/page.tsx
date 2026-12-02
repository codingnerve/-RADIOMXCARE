import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CallBanner } from "@/components/sections/CallBanner";
import { ButtonLink, CallButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About RadioMXCare",
  description:
    "RadioMXCare is an independent customer support service for drivers with car satellite radio questions. Learn what we do and how we approach support.",
  path: "/about",
  keywords: ["car radio customer support", "satellite radio support service"],
});

const PHILOSOPHY = [
  {
    title: "Listen first",
    body: "Every radio problem starts with someone describing what they see and hear. We begin there, not with a script.",
  },
  {
    title: "Say it plainly",
    body: "Satellite radio has plenty of jargon. We translate it, so you leave the call understanding your situation.",
  },
  {
    title: "Be honest about limits",
    body: "We are a support service, not a repair shop or the provider. When something is outside what we can do, we tell you.",
  },
];

const APPROACH = [
  "Ask what the radio is showing and when the problem began",
  "Separate the likely causes: activation, signal, lineup, subscription or hardware",
  "Suggest sensible, safe checks you can try while parked",
  "Explain the appropriate next step, and who to contact if it is not us",
];

const REASONS = [
  "Your radio will not play after buying a vehicle",
  "A channel you used to enjoy has gone missing",
  "The signal keeps cutting out",
  "You are unsure what a message on the display means",
  "You have questions about your subscription",
  "You are not sure which type of help you need",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Calm Voice When Your Radio Goes Quiet."
        lead="RadioMXCare is a customer support service for drivers with car satellite radio questions. We exist so that a puzzling display message does not have to ruin a good drive."
        crumbs={[{ name: "About Us", path: "/about" }]}
        image={IMAGES.aboutGauges}
        imageAlt="Dark car cabin at night with glowing instrument cluster gauges and city lights beyond the windshield"
        imagePosition="30% 70%"
        actions={
          <>
            <CallButton variant="call-dark" size="xl" label="Call" />
            <ButtonLink href="/services" variant="outline-light" size="xl" arrow>
              Our services
            </ButtonLink>
          </>
        }
      />

      {/* Brand introduction + what we do */}
      <section aria-labelledby="what-we-do" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-signal-600">What RadioMXCare does</p>
            <h2 id="what-we-do" className="display-md mt-4">
              Telephone and email support for satellite radio.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="space-y-5 text-[1.0625rem] leading-relaxed lg:col-span-7">
            <p>
              Satellite radio brings a wide range of music, talk, sport and comedy to the car. It
              also introduces questions that regular radio never did: activation, subscriptions,
              channel lineups and signal behavior.
            </p>
            <p>
              RadioMXCare helps drivers work through those questions. We assist with activation and
              reactivation enquiries, reception and antenna concerns, missing channels,
              subscription questions and general radio troubleshooting, all by phone or email.
            </p>
            <p className="font-semibold text-navy-950">
              We are an independent service. We do not make vehicles or radios, and we are not
              affiliated with any satellite radio provider or vehicle manufacturer.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Philosophy: big typographic statements */}
      <section aria-labelledby="philosophy" className="on-dark bg-navy-950 py-20 text-white sm:py-24 lg:py-28">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-cyan-400">Our support philosophy</p>
            <h2 id="philosophy" className="display-lg mt-4 text-white">
              Three ideas shape every conversation.
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">
            {PHILOSOPHY.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="bg-navy-950 p-7 pt-9 sm:p-9 sm:pt-11">
                <span
                  aria-hidden
                  className="tnum font-display text-6xl font-extrabold leading-none tracking-[-0.06em] text-transparent"
                  style={{ WebkitTextStroke: "1.5px #5b8cff" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-2xl font-extrabold tracking-[-0.025em] text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-muted-on-dark">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Service approach */}
      <section aria-labelledby="approach" className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-signal-600">Our service approach</p>
            <h2 id="approach" className="display-md mt-4">
              A simple, repeatable way of helping.
            </h2>
            <p className="mt-5 max-w-sm">
              No two radios behave exactly alike, but the way we work through a problem is always
              the same.
            </p>
          </Reveal>
          <div className="lg:col-span-7">
            <ol className="divide-y divide-line border-y border-line">
              {APPROACH.map((a, i) => (
                <Reveal as="li" key={a} delay={i * 0.05} className="flex gap-5 py-5">
                  <span className="tnum font-display text-sm font-bold text-signal-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.0625rem] text-navy-950">{a}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Reasons to contact */}
      <section aria-labelledby="reasons" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-signal-600">Reasons to get in touch</p>
            <h2 id="reasons" className="display-md mt-4">
              When customers call us.
            </h2>
            <p className="mt-5 max-w-sm">
              If you see yourself in this list, or none of it quite fits, a quick call is the
              easiest way to find out what to do next.
            </p>
          </Reveal>
          <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:col-span-7">
            {REASONS.map((r, i) => (
              <Reveal as="li" key={r} delay={(i % 2) * 0.05} className="flex items-start gap-3 border-t border-line pt-5">
                <Check aria-hidden className="mt-1 h-5 w-5 shrink-0 text-signal-500" strokeWidth={2.6} />
                <span className="text-navy-950">{r}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CallBanner id="about-cta" />
    </>
  );
}
