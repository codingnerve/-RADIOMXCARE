"use client";

import { SITE } from "@/data/site";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="shell py-24 sm:py-32">
      <p className="eyebrow text-signal-600">Something went wrong</p>
      <h1 className="display-lg mt-4 max-w-2xl">We hit a bump in the road.</h1>
      <p className="lede mt-5 max-w-lg">
        The page could not be displayed. You can try again, or reach us directly at{" "}
        <a href={SITE.phone.href} className="tnum font-semibold underline underline-offset-4">
          {SITE.phone.display}
        </a>
        .
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex min-h-12 items-center bg-navy-950 px-6 font-display font-bold text-white transition-colors hover:bg-signal-600"
      >
        Try again
      </button>
    </section>
  );
}
