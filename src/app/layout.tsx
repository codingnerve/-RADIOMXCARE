import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE } from "@/data/site";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { JsonLd } from "@/components/ui/JsonLd";
import { OG_IMAGE, organizationLd, websiteLd } from "@/lib/seo";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "RadioMXCare | Car Satellite Radio Support",
    template: "%s | RadioMXCare",
  },
  description:
    "Independent customer support for car satellite radio: activation, reactivation, missing channels, signal problems and subscription questions. Call (866) 942-7070.",
  applicationName: SITE.name,
  keywords: [
    "car satellite radio support",
    "satellite radio activation assistance",
    "satellite radio troubleshooting",
    "missing satellite radio channels",
    "satellite radio signal problems",
    "car radio customer support",
    "satellite radio subscription assistance",
  ],
  alternates: { canonical: SITE.url },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: "RadioMXCare | Car Satellite Radio Support",
    description:
      "Help with satellite radio activation, reception, channels and subscriptions. Talk to the RadioMXCare support team at (866) 942-7070.",
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "RadioMXCare | Car Satellite Radio Support",
    description:
      "Help with satellite radio activation, reception, channels and subscriptions. Call (866) 942-7070.",
    images: [OG_IMAGE.url],
  },
  formatDetection: { telephone: true, email: true, address: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070e22",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-sm bg-navy-950 px-4 py-3 font-display text-sm font-bold text-white shadow-lift transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <AnnouncementBar />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <JsonLd data={[organizationLd, websiteLd]} />
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          id="gtm-loader"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TM73G2CG"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
