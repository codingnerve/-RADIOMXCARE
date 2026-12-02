import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { DISCLAIMER, SITE } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Refund & Cancellation Policy",
  description:
    "RadioMXCare does not charge for support or take payments. Find out where to cancel or request a refund for a satellite radio subscription or purchase.",
  path: "/refund-policy",
});

const sections: LegalSection[] = [
  {
    title: "Overview",
    body: [
      "RadioMXCare does not charge for its customer support and does not take payments. Because you do not pay us anything or sign up to a plan with us, there is nothing for us to refund or cancel.",
      DISCLAIMER,
    ],
  },
  {
    title: "No sales through this website",
    body: [
      "This website does not sell subscriptions, hardware or vehicles, and does not process payments or orders.",
    ],
  },
  {
    title: "Cancellations",
    body: [
      "We do not sell subscriptions or plans, and you can stop using our support at any time. Contacting RadioMXCare does not cancel anything you have with another company.",
      "To cancel or change a satellite radio subscription, contact the provider that manages it. To cancel an equipment order, installation or repair booking, contact the company you ordered or booked from.",
      "Before you cancel, check that company’s terms for notice periods, cancellation fees and whether any unused time is refunded. Ask for written confirmation, keep it, and check later statements for further charges.",
    ],
  },
  {
    title: "Refunds from other companies",
    body: [
      "If you paid for a satellite radio subscription, radio equipment, a vehicle, or an installation or repair, any refund is governed by the terms of the company you paid. Please send your request to that company and check its deadlines, as they may be limited.",
      "We cannot issue, approve or guarantee a refund on another company’s behalf, and we cannot access, change or cancel your account with a provider.",
    ],
  },
  {
    title: "How we can help",
    body: [
      "We can help you understand common subscription terms, work out what to ask, and find the appropriate place to take up a cancellation, billing or refund question. The decision on any refund or cancellation fee rests with the company you paid.",
    ],
  },
  {
    title: "Charges you do not recognize",
    body: [
      "Check your receipt or bank statement to see which company made the charge, then contact that company. If you believe a charge was not authorized, contact your bank or card issuer promptly.",
      "If anyone asks you to pay them in RadioMXCare’s name, do not pay, and let us know using the contact details below. Please never send us card numbers or passwords.",
    ],
  },
  {
    title: "Your legal rights",
    body: [
      "Nothing in this policy limits any rights you have under applicable consumer protection law, including rights against the company you made a purchase from.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time, for example if our service changes. The “Last updated” date at the top of this page shows when it last changed.",
    ],
  },
  {
    title: "Contact us",
    body: [`Questions about this policy? Email ${SITE.email.address} or call ${SITE.phone.display}.`],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      path="/refund-policy"
      eyebrow="Legal"
      title="Refund & Cancellation Policy"
      intro="We do not take payments. Here is where to turn if you need to cancel or get a refund."
      sections={sections}
    />
  );
}
