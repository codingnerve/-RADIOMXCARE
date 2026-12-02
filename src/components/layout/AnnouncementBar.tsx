import { Phone } from "lucide-react";
import { SITE } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="on-dark bg-ink text-[0.8125rem] text-muted-on-dark">
      <div className="shell flex min-h-10 items-center justify-center gap-x-3 gap-y-1 py-2 text-center sm:justify-between sm:text-left">
        <p className="leading-snug">
          <span className="hidden sm:inline">
            Need help with your satellite radio? Our support team is just a call away.
          </span>
          <span className="sm:hidden">Radio trouble? Just call us.</span>
        </p>
        <a
          href={SITE.phone.href}
          className="tnum group inline-flex shrink-0 items-center gap-2 font-semibold text-white transition-colors hover:text-cyan-400"
        >
          <Phone aria-hidden className="h-3.5 w-3.5 text-cyan-400" strokeWidth={2.4} />
          {SITE.phone.display}
        </a>
      </div>
    </div>
  );
}
