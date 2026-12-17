/**
 * Shared site content: navigation, the three solution areas and the contact topics.
 * Pages read from here so names and links stay identical everywhere.
 */

export const NAV_LINKS = [
  { label: "Solutions", to: "/solutions" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
] as const;

export type SolutionId = "digital-presence" | "booking-operations" | "marketing-growth";

export type SolutionArea = {
  id: SolutionId;
  /** Short name used in navigation, tabs and the contact form. */
  name: string;
  /** One line that says what the area covers, in plain words. */
  summary: string;
  /** What a detailer gets, written as outcomes they would recognise. */
  includes: readonly string[];
  /** Value sent with the contact form when a visitor arrives from this area. */
  contactTopic: ContactTopic;
};

export const SOLUTION_AREAS: readonly SolutionArea[] = [
  {
    id: "digital-presence",
    name: "Digital Presence",
    summary:
      "A website that shows your work properly, explains your services clearly and helps people find you on Google.",
    includes: [
      "Detailing websites designed for phones first",
      "Service and package pages customers can understand",
      "Local SEO and Google Business Profile",
      "Brand refresh, social banners and promo graphics",
    ],
    contactTopic: "Website and online presence",
  },
  {
    id: "booking-operations",
    name: "Booking & Operations",
    summary:
      "Online booking, quote requests and one place to keep customers, vehicles and follow-ups in order.",
    includes: [
      "Online booking and appointment scheduling",
      "Quote and enquiry forms that collect the right details",
      "Customer, vehicle and job records with a simple dashboard",
      "Missed-call text back, reminders and follow-ups",
    ],
    contactTopic: "Online booking system",
  },
  {
    id: "marketing-growth",
    name: "Marketing & Growth",
    summary:
      "Campaigns that bring in new customers and follow-ups that bring existing ones back.",
    includes: [
      "Google Ads and Meta campaigns",
      "Landing pages for specific services and offers",
      "Review requests after each job",
      "Reactivation and rebooking messages",
    ],
    contactTopic: "Marketing and advertising",
  },
] as const;

export const CONTACT_TOPICS = [
  "Website and online presence",
  "Online booking system",
  "SEO and Google visibility",
  "Lead recovery and automation",
  "Marketing and advertising",
  "Multiple areas",
  "Not sure yet",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export function isContactTopic(value: unknown): value is ContactTopic {
  return typeof value === "string" && (CONTACT_TOPICS as readonly string[]).includes(value);
}

/** The five stages of the lead recovery workflow, in order. */
export const LEAD_RECOVERY_STEPS = ["Respond", "Answer", "Qualify", "Follow up", "Book"] as const;

/** Real project assets captured from precisiontoronto.com (client work). */
export const PRECISION_TORONTO = {
  name: "Precision Toronto",
  url: "https://precisiontoronto.com",
  location: "Ajax, Durham Region and the Greater Toronto Area, Canada",
  images: {
    homeDesktop: {
      src: "/work/precision-toronto/home-desktop.webp",
      width: 2160,
      height: 1350,
      alt: "Precision Toronto homepage on desktop: headline, booking buttons and a white Mercedes S-Class in front of a client's home",
    },
    homeMobile: {
      src: "/work/precision-toronto/home-mobile.webp",
      width: 780,
      height: 1688,
      alt: "Precision Toronto homepage on a phone, with the booking button kept at the top of the screen",
    },
    bookingDesktop: {
      src: "/work/precision-toronto/booking-desktop.webp",
      width: 2160,
      height: 1350,
      alt: "Precision Toronto online booking: five steps from vehicle to confirmation, with a live booking summary beside it",
    },
    bookingMobile: {
      src: "/work/precision-toronto/booking-mobile.webp",
      width: 780,
      height: 1688,
      alt: "Precision Toronto booking flow on a phone, showing step one of five and the vehicle choices",
    },
    servicesDesktop: {
      src: "/work/precision-toronto/services-desktop.webp",
      width: 2160,
      height: 1350,
      alt: "Precision Toronto services section with detailing, paint correction, ceramic coating and window tinting",
    },
    serviceDetailDesktop: {
      src: "/work/precision-toronto/ceramic-desktop.webp",
      width: 2160,
      height: 1350,
      alt: "Precision Toronto ceramic coating page with a breadcrumb, plain-language explanation and a book button",
    },
    clientsDesktop: {
      src: "/work/precision-toronto/clients-desktop.webp",
      width: 2160,
      height: 1350,
      alt: "Precision Toronto section showing recent client vehicles and the towns they serve across the GTA",
    },
    faqDesktop: {
      src: "/work/precision-toronto/faq-desktop.webp",
      width: 2160,
      height: 1350,
      alt: "Precision Toronto frequently asked questions section",
    },
    photoSClass: {
      src: "/work/precision-toronto/photo-hero-sclass-2.webp",
      width: 994,
      height: 1010,
      alt: "White Mercedes S-Class after a Precision Toronto detail, parked in front of a client's home",
    },
    photoCeramic: {
      src: "/work/precision-toronto/photo-ceramic-beading.webp",
      width: 1086,
      height: 1448,
      alt: "Water beading on a ceramic-coated black Porsche hood, photographed by Precision Toronto",
    },
  },
} as const;
