import Image from "next/image";
import { ButtonLink, CallButton } from "@/components/ui/Button";
import { Enter } from "@/components/ui/Enter";
import { SITE } from "@/data/site";
import { IMAGES } from "@/lib/images";

const TOPICS = ["Activation", "Reception", "Channels", "Subscriptions", "Troubleshooting"];

function EqBars() {
  return (
    <span aria-hidden className="flex h-4 items-end gap-[3px]">
      {[0.6, 1, 0.45, 0.85].map((h, i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom rounded-[1px] bg-cyan-400"
          style={{
            height: `${h * 100}%`,
            animation: `eq-bar ${1.1 + i * 0.18}s ease-in-out ${i * 0.12}s infinite`,
          }}
        />
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="on-dark edge-slant-bottom relative isolate overflow-hidden bg-navy-950 text-white"
    >
      <div className="bg-grid-dark absolute inset-0 -z-10 opacity-60" aria-hidden />

      <div className="shell grid lg:min-h-[44rem] lg:grid-cols-[minmax(0,1fr)_44%]">
        <div className="flex flex-col justify-center pb-10 pt-14 sm:pt-16 lg:pb-32 lg:pt-20">
          <Enter delay={0.05} y={12}>
            <p className="eyebrow inline-flex items-center gap-3 text-cyan-400">
              <span aria-hidden className="relative flex h-2 w-2">
                <span
                  className="absolute inset-0 rounded-full bg-cyan-400"
                  style={{ animation: "ping-ring 2.4s ease-out infinite" }}
                />
                <span className="relative h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              Car satellite radio support
            </p>
          </Enter>

          <Enter delay={0.15} y={26} duration={0.9}>
            <h1 id="hero-heading" className="display-xl mt-6 text-white">
              Stay Connected to the{" "}
              <span className="relative inline-block whitespace-nowrap text-cyan-400">
                Sound
                <svg
                  aria-hidden
                  viewBox="0 0 220 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-[0.14em] w-full"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M2 7c9 0 9-5 18-5s9 10 18 10 9-10 18-10 9 10 18 10 9-10 18-10 9 10 18 10 9-10 18-10 9 5 18 5" />
                </svg>
              </span>{" "}
              of Every&nbsp;Drive.
            </h1>
          </Enter>

          <Enter delay={0.3}>
            <p className="lede mt-7 max-w-xl text-muted-on-dark">
              Need assistance with your car satellite radio? RadioMXCare helps drivers navigate
              activation, reception, channel, and subscription-related concerns with convenient
              customer support.
            </p>
          </Enter>

          <Enter delay={0.42}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CallButton
                variant="call-dark"
                size="xl"
                label="Call Our Support Team"
                showNumber={false}
                className="w-full sm:w-auto"
              />
              <ButtonLink href="/services" variant="outline-light" size="xl" arrow className="w-full sm:w-auto">
                Explore Our Services
              </ButtonLink>
            </div>

            <a
              href={SITE.phone.href}
              className="tnum group mt-7 inline-flex flex-col text-white"
              aria-label={`Support line ${SITE.phone.display}`}
            >
              <span className="eyebrow text-signal-300">Support line</span>
              <span className="font-display text-[2rem] font-extrabold leading-tight tracking-[-0.035em] transition-colors group-hover:text-amber sm:text-5xl">
                {SITE.phone.display}
              </span>
            </a>
          </Enter>
        </div>
      </div>

      {/* Photo: bleeds to the right edge on desktop, a full-width band on mobile */}
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[48%]">
        <Enter className="hero-photo-clip photo-night absolute inset-0" scale={1.07} duration={1.6} y={0}>
          <Image
            src={IMAGES.hero}
            alt="Driver's view of a modern car dashboard at night, with a navigation display glowing beside the instrument cluster"
            fill
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover object-[88%_100%] [filter:brightness(1.35)_contrast(1.05)_saturate(1.1)]"
            placeholder="blur"
          />
        </Enter>
        {/* Seam wash so the copy column stays legible against the photo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-navy-950/60 lg:via-transparent lg:to-transparent"
        />

        {/* A head-unit style readout: purely descriptive, no live data implied */}
        <Enter
          delay={0.9}
          x={16}
          y={0}
          className="absolute right-6 top-6 hidden sm:block sm:w-[19.5rem] lg:right-8 lg:top-12"
        >
          <div className="border border-white/15 bg-navy-950/80 p-4 backdrop-blur-md sm:p-5">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-cyan-400">We can help with</p>
              <EqBars />
            </div>
            <ul className="mt-3 divide-y divide-white/10 text-[0.9375rem]">
              {TOPICS.slice(0, 4).map((t, i) => (
                <li key={t} className="flex items-center justify-between py-2">
                  <span className="text-white">{t}</span>
                  <span className="tnum text-xs font-semibold text-signal-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Enter>
      </div>
    </section>
  );
}
