import { PageHero } from "./PageHero";
import { LEGAL_UPDATED } from "@/data/site";

export type LegalSection = {
  title: string;
  body: React.ReactNode[];
};

/**
 * Shared layout for legal pages. Content lives in each page file so it is easy to edit.
 * NOTE: This text is a general-purpose starting point. Have it reviewed by a qualified
 * legal professional and completed with your registered business details before relying on it.
 */
export function LegalPage({
  title,
  eyebrow,
  intro,
  sections,
  path,
}: {
  title: string;
  eyebrow: string;
  intro: string;
  sections: LegalSection[];
  path: string;
}) {
  return (
    <>
      <PageHero
        tone="light"
        eyebrow={eyebrow}
        title={title}
        lead={intro}
        crumbs={[{ name: title, path }]}
      />
      <div className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-signal-600">Last updated</p>
              <p className="mt-2 font-display font-bold text-navy-950">{LEGAL_UPDATED}</p>
              <nav aria-label="On this page" className="mt-8 hidden lg:block">
                <ol className="divide-y divide-line border-y border-line text-[0.9375rem]">
                  {sections.map((s, i) => (
                    <li key={s.title}>
                      <a
                        href={`#sec-${i + 1}`}
                        className="flex min-h-10 items-center gap-3 py-2 text-body transition-colors hover:text-signal-600"
                      >
                        <span className="tnum text-xs font-bold text-signal-500">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>
          <article className="max-w-3xl lg:col-span-9">
            {sections.map((s, i) => (
              <section key={s.title} id={`sec-${i + 1}`} aria-labelledby={`sec-${i + 1}-h`} className="border-t border-line py-9 first:border-t-0 first:pt-0">
                <h2 id={`sec-${i + 1}-h`} className="font-display text-2xl font-extrabold tracking-[-0.025em] text-navy-950">
                  <span className="tnum mr-3 text-base font-bold text-signal-500">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="mt-4 space-y-4 text-[1.0625rem] leading-relaxed">
                  {s.body.map((b, j) => (
                    <p key={j}>{b}</p>
                  ))}
                </div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </>
  );
}
