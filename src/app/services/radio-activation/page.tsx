import type { Metadata } from "next";
import { ServicePage } from "@/components/sections/ServicePage";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("radio-activation");

export const metadata: Metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/services/radio-activation",
  keywords: service.keywords,
});

export default function Page() {
  return <ServicePage slug="radio-activation" />;
}
