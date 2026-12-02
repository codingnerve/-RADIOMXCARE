import type { Metadata } from "next";
import { ServicePage } from "@/components/sections/ServicePage";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("signal-reception");

export const metadata: Metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/services/signal-reception",
  keywords: service.keywords,
});

export default function Page() {
  return <ServicePage slug="signal-reception" />;
}
