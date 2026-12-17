import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServiceMosaic } from "@/components/sections/ServiceMosaic";
import { WhyUs } from "@/components/sections/WhyUs";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { EditorialDrive } from "@/components/sections/EditorialDrive";
import { CallBanner } from "@/components/sections/CallBanner";
import { FaqPreview } from "@/components/sections/FaqPreview";
import { JsonLd } from "@/components/ui/JsonLd";
import { HOME_FAQS } from "@/data/faqs";
import { faqLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "RadioMXCare | Car Satellite Radio Support & Activation Help",
  },
  description:
    "Independent customer support for car satellite radio: activation help, signal and reception guidance, missing channels and subscription questions. Call (866) 320-0078.",
  alternates: { canonical: "https://radiomxcare.com" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceMosaic />
      <WhyUs />
      <HowItWorksSection />
      <EditorialDrive />
      <CallBanner />
      <FaqPreview />
      <JsonLd data={faqLd(HOME_FAQS)} />
    </>
  );
}
