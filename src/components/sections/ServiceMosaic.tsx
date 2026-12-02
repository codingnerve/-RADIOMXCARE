import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GENERAL_SUPPORT, getService } from "@/data/services";
import { SERVICE_ICONS } from "@/components/ui/ServiceIcons";
import { Reveal } from "@/components/ui/Reveal";
import { ChannelsArt, DialArt, RingsArt } from "@/components/ui/ServiceArt";
import { cn } from "@/lib/utils";

function CardHead({
  index,
  Icon,
  tone,
}: {
  index: string;
  Icon: (p: { className?: string }) => React.JSX.Element;
  tone: "dark" | "light" | "blue";
}) {
  return (
    <div className="flex items-start justify-between">
      <span
        className={cn(
          "grid h-12 w-12 place-items-center border",
          tone === "light" ? "border-navy-950/15 text-signal-600" : "border-white/25 text-white",
        )}
      >
        <Icon className="h-7 w-7" />
      </span>
      <span
        className={cn(
          "tnum font-display text-sm font-bold tracking-widest",
          tone === "light" ? "text-navy-600/60" : "text-white/55",
        )}
      >
        {index}
      </span>
    </div>
  );
}

function MoreLink({ tone }: { tone: "dark" | "light" | "blue" }) {
  return (
    <span
      className={cn(
        "mt-6 inline-flex items-center gap-1.5 font-display text-sm font-bold",
        tone === "light" ? "text-signal-600" : "text-white",
      )}
    >
      Learn more
      <ArrowUpRight
        aria-hidden
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </span>
  );
}

const cardBase =
  "group relative isolate flex min-h-[19rem] flex-col justify-between overflow-hidden p-6 transition-shadow duration-300 hover:shadow-lift sm:p-8 lg:min-h-[23rem]";

export function ServiceMosaic() {
  const activation = getService("radio-activation");
  const signal = getService("signal-reception");
  const channels = getService("missing-channels");
  const subscription = getService("subscription-support");
  const trouble = getService("radio-troubleshooting");

  return (
    <section aria-labelledby="services-heading" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-signal-600">Support categories</p>
            <h2 id="services-heading" className="display-lg mt-4">
              Radio Support That Keeps You&nbsp;Moving.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="lede max-w-lg">
              Six ways we help drivers get back to the music. Pick the one that sounds like your
              situation, or simply call and tell us what you are hearing.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-12 lg:mt-16 lg:gap-5">
          {/* 01: Activation: photo-led */}
          <Reveal className="md:col-span-7">
            <Link href={`/services/${activation.slug}`} className={cn(cardBase, "on-dark h-full text-white")}>
              <Image
                src={activation.image}
                alt=""
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="-z-20 object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                placeholder="blur"
              />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/20" />
              <CardHead index={activation.index} Icon={SERVICE_ICONS[activation.slug]} tone="dark" />
              <div className="mt-24">
                <h3 className="display-md text-white">{activation.title}</h3>
                <p className="mt-3 max-w-md text-muted-on-dark">{activation.short}</p>
                <MoreLink tone="dark" />
              </div>
            </Link>
          </Reveal>

          {/* 02: Signal: dark with concentric rings */}
          <Reveal delay={0.08} className="md:col-span-5">
            <Link href={`/services/${signal.slug}`} className={cn(cardBase, "on-dark h-full bg-navy-900 text-white")}>
              <RingsArt className="absolute -bottom-px -right-px -z-10 h-[120%] w-[120%] text-signal-400 transition-transform duration-[900ms] ease-out group-hover:scale-105" />
              <CardHead index={signal.index} Icon={SERVICE_ICONS[signal.slug]} tone="dark" />
              <div className="mt-24">
                <h3 className="display-md text-white">{signal.title}</h3>
                <p className="mt-3 max-w-sm text-muted-on-dark">{signal.short}</p>
                <MoreLink tone="dark" />
              </div>
            </Link>
          </Reveal>

          {/* 03: Missing channels: light with lineup */}
          <Reveal className="md:col-span-5">
            <Link href={`/services/${channels.slug}`} className={cn(cardBase, "h-full bg-mist")}>
              <CardHead index={channels.index} Icon={SERVICE_ICONS[channels.slug]} tone="light" />
              <ChannelsArt className="my-8 max-w-[15rem]" />
              <div>
                <h3 className="display-md">{channels.title}</h3>
                <p className="mt-3 max-w-sm">{channels.short}</p>
                <MoreLink tone="light" />
              </div>
            </Link>
          </Reveal>

          {/* 04: Subscription: split, outlined */}
          <Reveal delay={0.08} className="md:col-span-7">
            <Link
              href={`/services/${subscription.slug}`}
              className={cn(cardBase, "h-full border border-line bg-white p-0! sm:p-0!")}
            >
              <div className="grid h-full md:grid-cols-[1.15fr_1fr]">
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <CardHead index={subscription.index} Icon={SERVICE_ICONS[subscription.slug]} tone="light" />
                  <div className="mt-16">
                    <h3 className="display-md">{subscription.title}</h3>
                    <p className="mt-3 max-w-sm">{subscription.short}</p>
                    <MoreLink tone="light" />
                  </div>
                </div>
                <div className="relative order-first aspect-[16/8] md:order-none md:aspect-auto">
                  <Image
                    src={subscription.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 28vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                    placeholder="blur"
                  />
                </div>
              </div>
            </Link>
          </Reveal>

          {/* 05: Troubleshooting: dial */}
          <Reveal className="md:col-span-6">
            <Link
              href={`/services/${trouble.slug}`}
              className={cn(cardBase, "h-full border border-line bg-white text-navy-950")}
              style={{ minHeight: "18rem" }}
            >
              <CardHead index={trouble.index} Icon={SERVICE_ICONS[trouble.slug]} tone="light" />
              <DialArt className="pointer-events-none absolute right-4 top-8 h-auto w-[62%] max-w-[17rem] text-navy-950 transition-transform duration-700 ease-out group-hover:-rotate-3 sm:right-8" />
              <div className="mt-28">
                <h3 className="display-md">{trouble.title}</h3>
                <p className="mt-3 max-w-sm">{trouble.short}</p>
                <MoreLink tone="light" />
              </div>
            </Link>
          </Reveal>

          {/* 06: General support: solid blue, phone-led */}
          <Reveal delay={0.08} className="md:col-span-6">
            <Link
              href="/contact"
              className={cn(cardBase, "on-dark h-full bg-signal-600 text-white hover:bg-signal-700")}
              style={{ minHeight: "18rem" }}
            >
              <div aria-hidden className="ruler-lg absolute inset-x-0 bottom-0 -z-10 text-white" />
              <CardHead index="06" Icon={SERVICE_ICONS.general} tone="blue" />
              <div className="mt-24">
                <h3 className="display-md text-white">{GENERAL_SUPPORT.title}</h3>
                <p className="mt-3 max-w-sm text-white/85">{GENERAL_SUPPORT.short}</p>
                <MoreLink tone="blue" />
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
