import Image, { type StaticImageData } from "next/image";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Enter } from "@/components/ui/Enter";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  crumbs: Crumb[];
  actions?: React.ReactNode;
  /** dark: navy with photo; light: cool-grey typographic header */
  tone?: "dark" | "light";
  image?: StaticImageData;
  imageAlt?: string;
  imagePosition?: string;
  /** Optional decorative element rendered over the image (aria-hidden art). */
  overlay?: React.ReactNode;
  /** Large outlined index number (used on service pages). */
  index?: string;
  headingId?: string;
};

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  actions,
  tone = "dark",
  image,
  imageAlt = "",
  imagePosition = "center",
  overlay,
  index,
  headingId = "page-heading",
}: Props) {
  const dark = tone === "dark";
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "relative isolate overflow-hidden",
        dark ? "on-dark edge-slant-bottom bg-navy-950 text-white" : "bg-mist",
      )}
    >
      {dark && <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10 opacity-50" />}

      <div className={cn("shell grid", image && "lg:grid-cols-[minmax(0,1fr)_42%]")}>
        <div className={cn("flex flex-col justify-center pt-8 sm:pt-10", dark ? "pb-14 lg:py-20 lg:pb-28" : "pb-14 lg:pb-20")}>
          <Enter delay={0.02} y={8}>
            <Breadcrumbs items={crumbs} tone={dark ? "dark" : "light"} />
          </Enter>

          <div className="relative mt-8 lg:mt-10">
            {index && (
              <span
                aria-hidden
                className="tnum -mb-2 block select-none font-display text-[5.5rem] font-extrabold leading-[0.85] tracking-[-0.06em] text-transparent sm:text-[7rem]"
                style={{ WebkitTextStroke: `1.5px ${dark ? "rgba(91,140,255,0.55)" : "rgba(30,99,255,0.35)"}` }}
              >
                {index}
              </span>
            )}
            <Enter delay={0.1} y={14}>
              <p className={cn("eyebrow relative", dark ? "text-cyan-400" : "text-signal-600")}>{eyebrow}</p>
              <h1
                id={headingId}
                className={cn("display-lg relative mt-4 max-w-3xl", dark ? "text-white" : "text-navy-950",)}
              >
                {title}
              </h1>
            </Enter>
            {lead && (
              <Enter delay={0.2}>
                <p className={cn("lede relative mt-6 max-w-xl", dark ? "text-muted-on-dark" : "text-body")}>{lead}</p>
              </Enter>
            )}
            {actions && (
              <Enter delay={0.3}>
                <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">{actions}</div>
              </Enter>
            )}
          </div>
        </div>
      </div>

      {image && (
        <div className="relative aspect-[16/10] w-full sm:aspect-[16/8] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[44%]">
          <Enter className="hero-photo-clip absolute inset-0" scale={1.05} duration={1.4} y={0}>
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
              style={{ objectPosition: imagePosition }}
              placeholder="blur"
            />
          </Enter>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-navy-950/55 lg:via-transparent" />
          {overlay}
        </div>
      )}
    </section>
  );
}
