import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { DISCLAIMER, SITE } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "The terms that apply when you use the RadioMXCare website and customer support service for car satellite radio questions.",
  path: "/terms-and-conditions",
});

const sections: LegalSection[] = [
  {
    title: "Acceptance of these terms",
    body: [
      "By accessing radiomxcare.com or using RadioMXCare’s customer support, you agree to these Terms & Conditions. If you do not agree, please do not use the website or service.",
    ],
  },
  {
    title: "About our service",
    body: [
      "RadioMXCare provides telephone and email customer support and general guidance for drivers with car satellite radio questions, including activation, reception, channels, subscriptions and troubleshooting.",
      DISCLAIMER,
      "This website does not sell subscriptions, hardware or vehicles, and does not process payments.",
    ],
  },
  {
    title: "Guidance only, no guarantees",
    body: [
      "Information and guidance we provide is general in nature and offered in good faith. We do not guarantee any particular outcome, resolution, response time or availability of support. Whether a feature, channel, plan or service is available to you is determined by the relevant provider, your vehicle and your equipment, not by RadioMXCare.",
    ],
  },
  {
    title: "Your responsibilities",
    body: [
      "Please provide accurate information when you contact us. Only look at, adjust or troubleshoot vehicle equipment when it is safe and lawful to do so, and never while driving. Follow your vehicle manufacturer’s instructions and seek professional help for any repair or installation work.",
    ],
  },
  {
    title: "Acceptable use of the website",
    body: [
      "You agree not to misuse the website, including by attempting to gain unauthorized access, interfering with its operation, submitting unlawful, abusive or misleading content, or using automated means to submit forms or scrape content.",
    ],
  },
  {
    title: "Intellectual property",
    body: [
      "The website’s design, text, logos and other materials are owned by or licensed to RadioMXCare and are protected by applicable intellectual property laws. Third-party names and trademarks mentioned on the site belong to their respective owners and are used for identification only.",
    ],
  },
  {
    title: "Third-party services and links",
    body: [
      "The website may refer to or link to third-party services. We do not control and are not responsible for those services, and your use of them is subject to their own terms.",
    ],
  },
  {
    title: "Disclaimer and limitation of liability",
    body: [
      "The website and our support are provided “as is” and “as available”, without warranties of any kind to the fullest extent permitted by law. To the fullest extent permitted by law, RadioMXCare will not be liable for any indirect, incidental, special or consequential loss arising from your use of the website or reliance on guidance provided. Nothing in these terms excludes liability that cannot be excluded under applicable law.",
    ],
  },
  {
    title: "Privacy",
    body: [
      "Our handling of personal information is described in our Privacy Policy, which forms part of these terms.",
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      "We may update these terms from time to time. The “Last updated” date shows when they last changed. Continued use of the website after an update means you accept the revised terms.",
    ],
  },
  {
    title: "Governing law",
    body: [
      "These terms are governed by the laws applicable in the place where RadioMXCare operates, without regard to conflict-of-law principles. Specific governing-law and venue details will be confirmed here once RadioMXCare’s business registration details are finalized.",
    ],
  },
  {
    title: "Contact us",
    body: [`Questions about these terms? Email ${SITE.email.address} or call ${SITE.phone.display}.`],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      path="/terms-and-conditions"
      eyebrow="Legal"
      title="Terms & Conditions"
      intro="The ground rules for using our website and support service."
      sections={sections}
    />
  );
}
