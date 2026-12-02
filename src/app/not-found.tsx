import type { Metadata } from "next";
import { ButtonLink, CallButton } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
      <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10 opacity-50" />
      <div className="shell">
        <p className="eyebrow text-cyan-400">Error 404</p>
        <h1 className="display-xl mt-5 max-w-3xl text-white">Lost the signal.</h1>
        <p className="lede mt-6 max-w-lg text-muted-on-dark">
          The page you are looking for is not here. Head back to the homepage, or call us and we
          will point you in the right direction.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" variant="outline-light" size="xl" arrow>
            Back to home
          </ButtonLink>
          <CallButton variant="call-dark" size="xl" label="Call" />
        </div>
        <div aria-hidden className="mt-16 text-signal-300">
          <div className="ruler-lg" />
        </div>
      </div>
    </section>
  );
}
