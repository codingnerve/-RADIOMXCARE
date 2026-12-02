import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { IMAGES } from "@/lib/images";

const MOMENTS = [
  { k: "Entertainment on the road", v: "Music, talk, sports and comedy for every kind of trip." },
  { k: "Satellite radio convenience", v: "The same station stays with you mile after mile." },
  { k: "Channel availability", v: "A wide lineup, as long as your plan and radio line up." },
  { k: "Radio connectivity", v: "A clear signal and a healthy connection make the difference." },
  { k: "Help when issues occur", v: "A real person to talk to when something goes quiet." },
];

export function EditorialDrive() {
  return (
    <section aria-labelledby="drive-heading" className="relative overflow-hidden bg-mist py-20 sm:py-24 lg:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Photo composition: a tall portrait with a smaller road frame overlapping */}
        <Reveal className="relative pb-16 sm:pb-24 lg:col-span-6 lg:pb-20" y={30}>
          <div className="relative ml-0 aspect-[4/5] w-[88%] overflow-hidden sm:w-[82%]">
            <Image
              src={IMAGES.editorialInfotainment}
              alt="A car infotainment touchscreen showing media and navigation apps, framed by the steering wheel and air vents at dusk"
              fill
              sizes="(min-width: 1024px) 42vw, 90vw"
              className="object-cover object-[62%_50%] transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
              placeholder="blur"
            />
          </div>
          <div className="absolute bottom-0 right-0 aspect-[4/3] w-[62%] overflow-hidden border-[6px] border-mist shadow-lift sm:w-[56%]">
            <Image
              src={IMAGES.editorialRoad}
              alt="View over the hood of a car on a mountain highway with a snow-capped peak ahead"
              fill
              sizes="(min-width: 1024px) 26vw, 56vw"
              className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.04]"
              placeholder="blur"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:pl-6">
          <Reveal>
            <p className="eyebrow text-signal-600">The driving experience</p>
            <h2 id="drive-heading" className="display-lg mt-4">
              Good Roads Deserve a Great&nbsp;Soundtrack.
            </h2>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed">
              <p>
                There is a particular kind of quiet that settles over a long drive when the right
                song comes on. Satellite radio is part of that for many drivers: one station that
                follows you from city streets to open highway, without hunting for a frequency.
              </p>
              <p>
                When it works, you barely notice it. When it does not, a missing channel, a
                dropped signal or a puzzling message on the display can take the shine off the
                trip. That is where we come in. We do not make vehicles or radios. We help you
                understand what you are seeing and what to do next.
              </p>
            </div>
          </Reveal>

          <ul className="mt-10 divide-y divide-line border-y border-line">
            {MOMENTS.map((x, i) => (
              <Reveal as="li" key={x.k} delay={i * 0.05} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <span className="font-display text-[0.9375rem] font-bold text-navy-950">{x.k}</span>
                <span className="text-[0.9375rem]">{x.v}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-9">
            <ButtonLink href="/how-it-works" variant="outline" size="lg" arrow>
              See how our support works
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
