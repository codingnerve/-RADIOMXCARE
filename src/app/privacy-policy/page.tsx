import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { SITE } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How RadioMXCare collects, uses and protects the information you share when you contact us by phone, email or the website contact form.",
  path: "/privacy-policy",
});

const sections: LegalSection[] = [
  {
    title: "Who we are",
    body: [
      "RadioMXCare (“we”, “us”, “our”) is an independent customer support service for drivers with car satellite radio questions. This policy explains how we handle personal information when you use radiomxcare.com or contact us.",
      "RadioMXCare is not affiliated with any satellite radio provider, vehicle manufacturer or radio equipment brand.",
    ],
  },
  {
    title: "Information we collect",
    body: [
      "Information you give us: when you use the contact form we collect your name, email address, phone number (optional), the subject of your enquiry and your message. When you call or email us, we receive the details you choose to share, such as your name, phone number and a description of your radio issue.",
      "Information collected automatically: like most websites, our hosting infrastructure may record technical information such as IP address, browser type and the pages requested, for security and reliability purposes.",
      "Please do not send us payment card details, passwords or other highly sensitive information. We will never ask for them through the website.",
    ],
  },
  {
    title: "How we use information",
    body: [
      "We use the information you provide to respond to your enquiry, provide the support you ask for, keep records of our communications with you, and improve our service.",
      "We use technical information to keep the website secure, prevent abuse (for example, spam submissions) and understand whether the site is working as intended.",
    ],
  },
  {
    title: "How we share information",
    body: [
      "We do not sell your personal information.",
      "We may share information with service providers that help us operate, such as website hosting and email delivery providers, and only as needed for them to perform those services. We may also disclose information where required by law or to protect our rights, users or the public.",
    ],
  },
  {
    title: "Cookies and similar technologies",
    body: [
      "At the time of writing, this website does not use advertising cookies. Our hosting or security tools may use strictly necessary technical mechanisms. If we add analytics or other optional technologies in future, we will update this policy.",
    ],
  },
  {
    title: "Data retention and security",
    body: [
      "We keep personal information only for as long as needed for the purposes described above, or as required by law. We use reasonable technical and organizational measures to protect information, including encrypted connections and server-side validation of form submissions. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    title: "Your choices and rights",
    body: [
      `Depending on where you live, you may have rights to access, correct or delete personal information we hold about you, or to object to certain uses. To make a request, contact us at ${SITE.email.address} or ${SITE.phone.display}. We may need to verify your identity before acting on a request.`,
    ],
  },
  {
    title: "Third-party links",
    body: [
      "Our website may link to third-party websites. We are not responsible for their content or privacy practices, and we encourage you to read their policies.",
    ],
  },
  {
    title: "Children’s privacy",
    body: [
      "Our service is intended for adults who own or use vehicles. We do not knowingly collect personal information from children.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The “Last updated” date at the top of this page shows when it last changed. Continued use of the website after an update means you accept the revised policy.",
    ],
  },
  {
    title: "Contact us",
    body: [
      `Questions about this policy? Email ${SITE.email.address} or call ${SITE.phone.display}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      path="/privacy-policy"
      eyebrow="Legal"
      title="Privacy Policy"
      intro="What we collect, why we collect it, and the choices you have."
      sections={sections}
    />
  );
}
