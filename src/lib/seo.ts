import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";
import type { FaqItem } from "@/types";

export const OG_IMAGE = {
  url: "/og/radiomxcare-og.jpg",
  width: 1200,
  height: 630,
  alt: "RadioMXCare: car satellite radio support",
};

type PageMeta = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noindex?: boolean;
};

/** One place to build per-page metadata so every page gets canonical, OG and Twitter tags. */
export function buildMetadata({ title, description, path, keywords, noindex }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE.name,
      title: `${title} | ${SITE.name}`,
      description,
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.name}`,
      description,
      images: [OG_IMAGE.url],
    },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/logos/radiomxcare-logo.png`,
  description: SITE.description,
  email: SITE.email.address,
  telephone: SITE.phone.e164,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: SITE.phone.e164,
      email: SITE.email.address,
    },
  ],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  publisher: { "@id": `${SITE.url}/#organization` },
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    serviceType: "Customer support",
    provider: { "@id": `${SITE.url}/#organization` },
  };
}
