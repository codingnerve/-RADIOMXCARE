import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { COPYRIGHT_YEAR, DISCLAIMER, FOOTER_LINKS, SITE } from "@/data/site";
import { Logo } from "@/components/ui/Logo";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="eyebrow text-signal-300">{title}</h2>
      <ul className="mt-5 space-y-1">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link
              href={l.href}
              className="inline-flex min-h-9 items-center text-[0.9375rem] text-muted-on-dark transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="on-dark relative bg-navy-950 text-muted-on-dark">
      <div className="text-signal-300">
        <div className="ruler-lg" aria-hidden />
      </div>
      <div className="shell pb-10 pt-16 lg:pt-20">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="RadioMXCare home" className="inline-block">
              <Logo tone="white" />
            </Link>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed">
              Friendly customer support for drivers with car satellite radio questions: activation,
              reception, channels and subscriptions.
            </p>
            <a
              href={SITE.phone.href}
              className="tnum group mt-8 inline-flex items-center gap-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white transition-colors hover:text-amber sm:text-[2rem]"
              aria-label={`Call support ${SITE.phone.display}`}
            >
              <span className="grid h-11 w-11 place-items-center rounded-sm bg-amber text-navy-950">
                <Phone aria-hidden className="h-5 w-5" strokeWidth={2.4} />
              </span>
              {SITE.phone.display}
            </a>
            <a
              href={SITE.email.href}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-white underline decoration-white/30 decoration-1 underline-offset-[5px] hover:decoration-white"
            >
              <Mail aria-hidden className="h-4 w-4 text-cyan-400" />
              {SITE.email.address}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:col-span-8 lg:pl-10">
            <FooterColumn title="Company" links={FOOTER_LINKS.company} />
            <FooterColumn title="Support" links={FOOTER_LINKS.support} />
            <div className="col-span-2 sm:col-span-1">
              <FooterColumn title="Information" links={FOOTER_LINKS.information} />
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="max-w-4xl text-[0.8125rem] leading-relaxed text-muted-on-dark/90">
            {DISCLAIMER}
          </p>
          <div className="mt-6 flex flex-col gap-2 text-[0.8125rem] sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {COPYRIGHT_YEAR} RadioMXCare. All rights reserved.
            </p>
            <p>
              <a
                href={SITE.url}
                className="hover:text-white"
              >
                radiomxcare.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
