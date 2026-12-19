/**
 * Shared site content: navigation, the three solution areas and the contact topics.
 * Pages read from here so names and links stay identical everywhere.
 */

/** The site is one page plus contact, so most links jump to a section of the homepage. */
export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/", hash: "about" },
  { label: "Services", to: "/", hash: "what-we-do" },
  { label: "How It Works", to: "/", hash: "how-it-works" },
  { label: "Contact", to: "/contact" },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];

export type SolutionId = "digital-presence" | "booking-operations" | "marketing-growth";

/** Service pages that exist so far. Areas without one link to the contact form. */
export type ServicePath =
  "/services/website-design-for-detailers" | "/services/booking-and-follow-up-for-detailers";

export type SolutionArea = {
  id: SolutionId;
  /** Two-digit index shown beside the name. */
  number: string;
  /** Full name used in headings, navigation and the footer. */
  name: string;
  /** One line that says what the area covers, in plain words. */
  summary: string;
  /** The services in this area, short enough for a list. */
  includes: readonly string[];
  /** Value sent with the contact form when a visitor arrives from this area. */
  contactTopic: ContactTopic;
  /** The area's service page, where one exists. */
  servicePath?: ServicePath;
};

export const SOLUTION_AREAS: readonly SolutionArea[] = [
  {
    id: "digital-presence",
    number: "01",
    name: "Digital Presence & Visibility",
    summary:
      "A professional online presence that helps customers understand your services, trust your work and find you on Google.",
    includes: [
      "Website design and development",
      "Service, package and landing pages",
      "Mobile-first layouts",
      "Brand and visual identity improvements",
      "Local SEO and Google Business Profile",
    ],
    contactTopic: "Website & Online Presence",
    servicePath: "/services/website-design-for-detailers",
  },
  {
    id: "booking-operations",
    number: "02",
    name: "Booking & Business Automation",
    summary:
      "Easier appointment requests for customers, and one organised place for you to manage bookings, enquiries and follow-ups.",
    includes: [
      "Online booking and scheduling",
      "Quote and enquiry forms",
      "Customer and vehicle records",
      "Reminders, email and SMS notifications",
      "Missed-call text back and lead follow-up",
    ],
    contactTopic: "Booking Systems",
    servicePath: "/services/booking-and-follow-up-for-detailers",
  },
  {
    id: "marketing-growth",
    number: "03",
    name: "Marketing & Customer Growth",
    summary:
      "Reach people searching for what you do, run better campaigns and bring past customers back.",
    includes: [
      "Google and Meta advertising",
      "Campaign landing pages",
      "Review collection",
      "Customer reactivation and retention",
      "Social creatives and promotional designs",
    ],
    contactTopic: "Marketing & Advertising",
  },
] as const;

export const CONTACT_TOPICS = [
  "Website & Online Presence",
  "Booking Systems",
  "SEO & Google Visibility",
  "Lead Recovery & Automation",
  "Marketing & Advertising",
  "Multiple Areas",
  "Not Sure Yet",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export function isContactTopic(value: unknown): value is ContactTopic {
  return typeof value === "string" && (CONTACT_TOPICS as readonly string[]).includes(value);
}
