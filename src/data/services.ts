import { IMAGES } from "@/lib/images";
import type { Service, ServiceSlug } from "@/types";

export const SERVICES: Service[] = [
  {
    slug: "radio-activation",
    index: "01",
    title: "Radio Activation",
    navTitle: "Radio Activation",
    short:
      "Assistance with satellite radio activation and reactivation enquiries.",
    lead: "Whether the radio is brand new to you or has simply gone quiet, we help you understand what to check and what to do next.",
    description: [
      "Satellite radio only plays once the receiver in your vehicle is linked to an active subscription. That step is usually called activation, and it can come up when you buy a new or used vehicle, replace a receiver, or return to a service you paused.",
      "RadioMXCare helps drivers make sense of the activation and reactivation process. We listen to what you are seeing in the vehicle, talk through the information that is typically needed, and guide you toward the appropriate next steps.",
    ],
    concerns: [
      {
        title: "A new or pre-owned vehicle",
        body: "The radio shows a message about subscribing or activating, and you are not sure where to begin.",
      },
      {
        title: "Radio that stopped working",
        body: "Channels were playing before, and now the display asks you to call or subscribe.",
      },
      {
        title: "Reactivating after a break",
        body: "You previously used satellite radio and want to understand how to bring it back.",
      },
      {
        title: "Finding the radio ID",
        body: "You have been asked for a radio identification number and are not sure where it appears.",
      },
    ],
    assist: [
      {
        title: "Explain the activation process",
        body: "We walk through what activation means and what information is generally involved.",
      },
      {
        title: "Talk through what you see",
        body: "Describe the message on your display and we will help you interpret it.",
      },
      {
        title: "Point you to the next step",
        body: "You leave the call knowing what to do next, and who to contact if another party needs to be involved.",
      },
    ],
    faqs: [
      {
        q: "Can I get help activating my car's satellite radio?",
        a: "Yes. You can call RadioMXCare to talk through activation or reactivation questions. Our team will guide you through the typical steps and help you understand your options.",
      },
      {
        q: "What information should I have ready?",
        a: "It helps to have your vehicle nearby so you can read the message on the radio display. If you know your radio ID or the vehicle make, model and year, those details can make the conversation quicker.",
      },
      {
        q: "I bought a used car and the radio will not play. Where do I start?",
        a: "A previous owner's subscription usually does not carry over to a new owner. Call us, describe what the radio is showing, and we will help you understand the next steps.",
      },
    ],
    related: ["subscription-support", "radio-troubleshooting", "missing-channels"],
    image: IMAGES.activation,
    imageAlt:
      "Car infotainment display showing a music playlist above the climate controls",
    metaTitle: "Satellite Radio Activation Assistance",
    metaDescription:
      "Need help activating or reactivating your car's satellite radio? Call RadioMXCare at (866) 320-0078 for friendly guidance on activation questions.",
    keywords: [
      "satellite radio activation assistance",
      "car satellite radio activation",
      "satellite radio reactivation",
    ],
  },
  {
    slug: "signal-reception",
    index: "02",
    title: "Signal & Reception",
    navTitle: "Signal & Reception",
    short:
      "Guidance for weak reception, signal interruptions, and antenna-related concerns.",
    lead: "Dropouts, static and the dreaded “acquiring signal” message are frustrating. We help you work out what is most likely behind them.",
    description: [
      "Satellite radio depends on a clear path between your vehicle's antenna and the signal overhead. Tall buildings, tunnels, dense tree cover, parking structures and underpasses can all interrupt it, and so can a loose antenna connection or an obstructed antenna.",
      "RadioMXCare helps you tell the difference between a temporary environmental interruption and a recurring issue worth investigating further. We talk through when the problem happens and guide you through sensible checks.",
    ],
    concerns: [
      {
        title: "Cutting in and out",
        body: "Audio drops while driving, even in open areas, and then returns on its own.",
      },
      {
        title: "“Acquiring signal” messages",
        body: "The display shows a signal or antenna message and the radio stays silent.",
      },
      {
        title: "Problems after a vehicle change",
        body: "Reception changed after a repair, an installation or an accessory was added.",
      },
      {
        title: "Only bad in certain places",
        body: "Everything sounds fine until you reach a particular route, garage or neighborhood.",
      },
    ],
    assist: [
      {
        title: "Pin down the pattern",
        body: "Where, when and how often the problem happens tells us a great deal.",
      },
      {
        title: "Suggest practical checks",
        body: "We outline simple checks around the antenna area and the radio display that you can do safely.",
      },
      {
        title: "Know when to seek a technician",
        body: "If the issue appears to be hardware-related, we explain when it makes sense to have the vehicle inspected.",
      },
    ],
    faqs: [
      {
        q: "Can I get assistance with weak signal reception?",
        a: "Yes. Call RadioMXCare and describe when the signal drops. We will help you consider likely causes and the sensible checks to try next.",
      },
      {
        q: "Why does my radio cut out in some places?",
        a: "Satellite signals can be blocked by tunnels, garages, tall buildings and dense tree cover. Interruptions only in those places are often environmental. If the radio drops in open areas too, it is worth looking further.",
      },
      {
        q: "Will RadioMXCare repair my antenna?",
        a: "RadioMXCare provides guidance by telephone. If your issue appears to need a physical repair or replacement, we will explain that and suggest the right kind of professional to contact.",
      },
    ],
    related: ["radio-troubleshooting", "missing-channels", "radio-activation"],
    image: IMAGES.signal,
    imageAlt: "Close-up of a small mast antenna on the body of a vehicle",
    metaTitle: "Satellite Radio Signal & Reception Help",
    metaDescription:
      "Satellite radio cutting out or showing a signal message? RadioMXCare offers guidance on reception problems and antenna concerns. Call (866) 320-0078.",
    keywords: [
      "satellite radio signal problems",
      "car satellite radio reception",
      "satellite radio antenna troubleshooting",
    ],
  },
  {
    slug: "missing-channels",
    index: "03",
    title: "Missing Channels",
    navTitle: "Missing Channels",
    short:
      "Help understanding missing channels and channel lineup issues.",
    lead: "Favorite channel gone, or a lineup that looks different from what you expected? We help you understand why and what to do about it.",
    description: [
      "Channel lineups can look different from one radio, package or plan to another, and they change over time. Sometimes a channel seems to have vanished when it has moved, been renamed or is simply not part of your current package.",
      "RadioMXCare helps you work out whether the missing channels are a lineup matter, a subscription matter or something your radio needs attention for, and points you toward the right next step.",
    ],
    concerns: [
      {
        title: "A favorite channel disappeared",
        body: "It used to be on your radio and you cannot find it in the list now.",
      },
      {
        title: "Fewer channels than expected",
        body: "The list on your radio looks shorter than you remember or were told to expect.",
      },
      {
        title: "Only some channels play",
        body: "A few channels are fine while others show a message or stay silent.",
      },
      {
        title: "Lineup after a change",
        body: "Channels changed after a subscription change, a vehicle swap or a radio update.",
      },
    ],
    assist: [
      {
        title: "Clarify what is on your radio",
        body: "We help you understand what you are seeing in the channel list and why it may differ.",
      },
      {
        title: "Separate lineup from subscription",
        body: "Many channel questions come down to package or account details. We help you tell which is which.",
      },
      {
        title: "Guide the follow-up",
        body: "If the question needs the provider or a technician, we explain who to speak with and what to say.",
      },
    ],
    faqs: [
      {
        q: "What should I do if my radio is missing channels?",
        a: "Call RadioMXCare and tell us which channels are missing and what the display shows. We will help you understand whether it is likely related to the lineup, your subscription, or the radio itself.",
      },
      {
        q: "Do all radios show the same channels?",
        a: "Not necessarily. What you see can depend on your subscription package and the radio in your vehicle, so two vehicles may show different lists.",
      },
      {
        q: "Can you add channels for me?",
        a: "Channel availability is determined by your subscription and the satellite radio provider. We can help you understand what you are seeing and guide you on where to ask about changes.",
      },
    ],
    related: ["subscription-support", "radio-activation", "radio-troubleshooting"],
    image: IMAGES.channels,
    imageAlt:
      "Dashboard with a navigation display, air vents and warm orange interior lighting",
    metaTitle: "Missing Satellite Radio Channels Help",
    metaDescription:
      "Missing satellite radio channels or an unexpected lineup? RadioMXCare helps you understand channel issues. Call (866) 320-0078 for guidance.",
    keywords: [
      "missing satellite radio channels",
      "satellite radio channel lineup help",
      "satellite radio channels not working",
    ],
  },
  {
    slug: "subscription-support",
    index: "04",
    title: "Subscription Assistance",
    navTitle: "Subscription Support",
    short:
      "Assistance with subscription-related questions and account enquiries.",
    lead: "Plans, renewals and account questions can be confusing. We help you get clear on what to ask and who to ask.",
    description: [
      "A satellite radio subscription connects your account to the radio in your vehicle. Questions about plans, renewals, trial periods and transfers are some of the most common reasons drivers reach out for help.",
      "RadioMXCare helps you organize your questions, understand the general process, and find the appropriate route for account-specific matters. We do not process payments or access your account on your behalf.",
    ],
    concerns: [
      {
        title: "Trial period ending",
        body: "You are not sure what happens when a trial ends or how to continue listening.",
      },
      {
        title: "Plan questions",
        body: "You would like to understand the differences between options before you decide.",
      },
      {
        title: "Radio and account not matching",
        body: "The radio does not seem to be linked to the account you expected.",
      },
      {
        title: "Changing vehicles",
        body: "You are selling, buying or swapping vehicles and want to know what that means for your radio.",
      },
    ],
    assist: [
      {
        title: "Make sense of the basics",
        body: "We explain common subscription terms in plain language.",
      },
      {
        title: "Prepare you to ask the right questions",
        body: "We help you work out what to ask and what details to have ready.",
      },
      {
        title: "Direct account-specific matters",
        body: "For details only the provider can see, we point you to the right place to take them up.",
      },
    ],
    faqs: [
      {
        q: "Can I ask about subscription-related issues?",
        a: "Yes. RadioMXCare can help you understand subscription terms and guide you on next steps. For matters that require access to your account, we will help you reach the appropriate place.",
      },
      {
        q: "Does RadioMXCare take payments?",
        a: "No. This website does not take payments or process orders. We provide customer support and guidance.",
      },
      {
        q: "Can you cancel or change my subscription?",
        a: "Changes to a subscription are made through the provider that manages it. We can help you understand your options and what to ask when you contact them.",
      },
    ],
    related: ["radio-activation", "missing-channels", "radio-troubleshooting"],
    image: IMAGES.subscription,
    imageAlt:
      "Car dashboard with a radio display, climate controls and glowing red dials",
    metaTitle: "Satellite Radio Subscription Assistance",
    metaDescription:
      "Questions about your satellite radio subscription? RadioMXCare helps drivers understand plans, renewals and account enquiries. Call (866) 320-0078.",
    keywords: [
      "satellite radio subscription assistance",
      "satellite radio account help",
      "car radio customer support",
    ],
  },
  {
    slug: "radio-troubleshooting",
    index: "05",
    title: "Radio Troubleshooting",
    navTitle: "Radio Troubleshooting",
    short:
      "General support for common receiver and radio functionality concerns.",
    lead: "When something is simply not behaving, a calm second pair of ears can help you narrow down what is going on.",
    description: [
      "Not every satellite radio problem fits neatly into one box. A radio may not power on, show an unfamiliar message, switch sources by itself, or behave differently after the battery has been disconnected or the vehicle serviced.",
      "RadioMXCare helps you describe the symptom clearly, think through the common causes and try sensible, safe checks. If the problem looks like it needs hands-on attention, we say so and tell you what kind of help to look for.",
    ],
    concerns: [
      {
        title: "No sound or no display",
        body: "The radio is on but silent, or the screen is blank or frozen.",
      },
      {
        title: "Unfamiliar messages",
        body: "The display shows a message you have not seen before and are not sure how to read.",
      },
      {
        title: "After battery or service work",
        body: "The radio behaves differently after the battery was disconnected or the vehicle was in for service.",
      },
      {
        title: "Switching sources",
        body: "The radio jumps between AM, FM, satellite or Bluetooth on its own.",
      },
    ],
    assist: [
      {
        title: "Help you describe the symptom",
        body: "A clear description is half the battle. We ask the questions that help.",
      },
      {
        title: "Walk through safe checks",
        body: "We suggest simple checks that you can try without tools or risk to the vehicle.",
      },
      {
        title: "Say when it needs a technician",
        body: "If it looks like a hardware matter, we tell you plainly and suggest next steps.",
      },
    ],
    faqs: [
      {
        q: "Can RadioMXCare help if my radio has no sound?",
        a: "Yes. We will ask a few questions about what you see and hear and walk you through common checks. Please only do checks that are safe, and never while driving.",
      },
      {
        q: "Do you work on the radio itself?",
        a: "No. RadioMXCare is a telephone and email support service. We help you understand the problem and what to try. If the receiver needs repair, we will suggest who to contact.",
      },
      {
        q: "Is troubleshooting only for satellite radio?",
        a: "Our focus is satellite radio. If your question touches on the wider infotainment system, we will tell you what we can and cannot help with.",
      },
    ],
    related: ["signal-reception", "radio-activation", "subscription-support"],
    image: IMAGES.troubleshooting,
    imageAlt: "Close-up of a vintage single-DIN car radio with two control knobs",
    metaTitle: "Satellite Radio Troubleshooting Support",
    metaDescription:
      "Satellite radio not working as expected? RadioMXCare offers troubleshooting guidance for common receiver and radio issues. Call (866) 320-0078.",
    keywords: [
      "satellite radio troubleshooting",
      "car radio customer support",
      "satellite radio not working",
    ],
  },
];

export function getService(slug: ServiceSlug): Service {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
}

/** The sixth, non-page category shown on the homepage and services overview. */
export const GENERAL_SUPPORT = {
  title: "General Customer Support",
  short:
    "Help directing customers toward the appropriate support options.",
  description:
    "Not sure which category your question belongs to? Call us. We will listen, ask a few questions, and point you toward the right support option.",
};
