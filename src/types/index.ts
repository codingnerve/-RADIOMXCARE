import type { StaticImageData } from "next/image";

export type ServiceSlug =
  | "radio-activation"
  | "signal-reception"
  | "missing-channels"
  | "subscription-support"
  | "radio-troubleshooting";

export type FaqItem = {
  q: string;
  a: string;
};

export type FaqCategory = {
  id: string;
  title: string;
  blurb: string;
  items: FaqItem[];
};

export type Service = {
  slug: ServiceSlug;
  index: string;
  title: string;
  navTitle: string;
  short: string;
  /** Hero sentence on the dedicated page. */
  lead: string;
  description: string[];
  concerns: { title: string; body: string }[];
  assist: { title: string; body: string }[];
  faqs: FaqItem[];
  related: ServiceSlug[];
  image: StaticImageData;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
};
