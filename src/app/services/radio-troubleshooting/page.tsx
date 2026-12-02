import type { Metadata } from "next";
import { ServicePage } from "@/components/sections/ServicePage";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("radio-troubleshooting");

export const metadata: Metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/services/radio-troubleshooting",
  keywords: service.keywords,
});

export default function Page() {
  return <ServicePage slug="radio-troubleshooting" />;
}
