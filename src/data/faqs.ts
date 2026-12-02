import type { FaqCategory, FaqItem } from "@/types";

export const HOME_FAQS: FaqItem[] = [
  {
    q: "How can I contact RadioMXCare?",
    a: "The quickest way is to call (866) 320-0078 and speak with our support team. You can also email support@radiomxcare.com or use the contact form on our Contact page.",
  },
  {
    q: "Can I get help with satellite radio activation?",
    a: "Yes. Call us and describe what your radio is showing. We will help you understand the activation or reactivation process and guide you toward the appropriate next steps.",
  },
  {
    q: "What should I do if my radio is missing channels?",
    a: "Call us and tell us which channels you cannot find and what the display says. Missing channels can relate to the channel lineup, your subscription, or the radio itself, and we will help you work out which.",
  },
  {
    q: "Can I get assistance with weak signal reception?",
    a: "Yes. We can talk through when and where your signal drops and suggest sensible checks. If it looks like a hardware issue, we will tell you when it makes sense to have the vehicle inspected.",
  },
  {
    q: "Can I ask about subscription-related issues?",
    a: "Yes. We can help you understand subscription terms and what to ask. For matters that need access to your account, we will help you find the right place to take them up.",
  },
  {
    q: "How can I email customer support?",
    a: "Send a message to support@radiomxcare.com, or use the form on our Contact page. Please include a short description of the issue and a phone number if you would like a call back.",
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "contacting-us",
    title: "Contacting RadioMXCare",
    blurb: "The fastest ways to reach the team.",
    items: [
      HOME_FAQS[0],
      HOME_FAQS[5],
      {
        q: "What should I have ready when I call?",
        a: "If you can, sit in or near the vehicle so you can read the message on the radio display. Details such as the vehicle make, model and year, and your radio ID if you know it, can make the conversation quicker. None of this is required to get started.",
      },
      {
        q: "Is it safe to troubleshoot while driving?",
        a: "No. Please only look at the radio or try any suggested check when the vehicle is safely parked.",
      },
    ],
  },
  {
    id: "activation",
    title: "Activation & Reactivation",
    blurb: "Getting a radio ready to play.",
    items: [
      HOME_FAQS[1],
      {
        q: "I bought a used vehicle. Will the old subscription still work?",
        a: "A previous owner's subscription generally does not carry over to a new owner. Call us and we will help you understand what typically happens and what to do next.",
      },
      {
        q: "Can I reactivate a radio I have not used in a while?",
        a: "In many cases, yes. Call us and describe what the radio shows, and we will guide you through the process of getting started again.",
      },
      {
        q: "Where do I find my radio ID?",
        a: "Where it appears varies by radio and vehicle. It is commonly shown on the radio display or in its settings menu. If you cannot find it, call us and we will help you look.",
      },
    ],
  },
  {
    id: "channels-and-signal",
    title: "Channels, Signal & Reception",
    blurb: "When the sound is not what it should be.",
    items: [
      HOME_FAQS[2],
      HOME_FAQS[3],
      {
        q: "Why does my radio say it is acquiring signal?",
        a: "That message usually means the receiver cannot currently detect the signal. It can be a short-term environmental issue, such as a tunnel or garage, or it can point to an antenna or connection concern. We can help you tell which.",
      },
      {
        q: "Do tall buildings or trees affect satellite radio?",
        a: "They can. Satellite radio generally needs a reasonably clear view of the sky, so dense cover can cause interruptions. Short dropouts in these places are common.",
      },
    ],
  },
  {
    id: "subscriptions",
    title: "Subscriptions & Accounts",
    blurb: "Plans, renewals and account questions.",
    items: [
      HOME_FAQS[4],
      {
        q: "Can I buy or pay for a subscription through this website?",
        a: "No. This website does not sell subscriptions or take payments. RadioMXCare provides customer support and guidance only.",
      },
      {
        q: "What happens when a trial ends?",
        a: "Trial terms vary by vehicle and offer. Call us and we will help you understand what to look for and who to ask about your specific trial.",
      },
    ],
  },
  {
    id: "about",
    title: "About RadioMXCare",
    blurb: "Who we are and what we do.",
    items: [
      {
        q: "Is RadioMXCare affiliated with a satellite radio provider or car maker?",
        a: "No. RadioMXCare is an independent customer support service. We are not affiliated with, endorsed by, or sponsored by any satellite radio provider, vehicle manufacturer, or radio equipment brand.",
      },
      {
        q: "Does RadioMXCare sell radios or repair vehicles?",
        a: "No. We provide telephone and email guidance. If your issue needs hands-on work, we will tell you so and suggest the appropriate kind of help.",
      },
      {
        q: "How is my information used?",
        a: "We use the information you share to respond to your enquiry. Please read our Privacy Policy for details.",
      },
    ],
  },
];

export const ALL_FAQS: FaqItem[] = FAQ_CATEGORIES.flatMap((c) => c.items);
