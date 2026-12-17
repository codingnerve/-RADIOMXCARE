export const SITE = {
  name: "RadioMXCare",
  url: "https://radiomxcare.com",
  tagline: "Car satellite radio support",
  description:
    "RadioMXCare is an independent customer support service for drivers who need help with car satellite radio activation, reception, missing channels, and subscription questions.",
  phone: {
    display: "(866) 320-0078",
    href: "tel:+18663200078",
    e164: "+18663200078",
  },
  email: {
    address: "support@radiomxcare.com",
    href: "mailto:support@radiomxcare.com",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = {
  company: [
    { label: "RadioMXCare", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
  support: [
    { label: "Radio Activation", href: "/services/radio-activation" },
    { label: "Signal & Reception", href: "/services/signal-reception" },
    { label: "Channel Assistance", href: "/services/missing-channels" },
    { label: "Subscription Support", href: "/services/subscription-support" },
  ],
  information: [
    { label: "FAQ", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Refund & Cancellation", href: "/refund-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
} as const;

export const DISCLAIMER =
  "RadioMXCare is an independent customer support service. We are not affiliated with, endorsed by, or sponsored by any satellite radio provider, vehicle manufacturer, or radio equipment brand. All product names, logos, and trademarks mentioned belong to their respective owners and are used for identification only.";

/** Last time the legal copy was reviewed. Update when the text changes. */
export const LEGAL_UPDATED = "December 2, 2026";

/** Static on purpose: reading the current date during prerender is not allowed with Cache Components. */
export const COPYRIGHT_YEAR = 2026;
