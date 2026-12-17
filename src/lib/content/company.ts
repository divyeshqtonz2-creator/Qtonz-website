import type { Fact, Milestone, OfficeLocation, Partner, SocialLink } from "@/lib/content/types";

/**
 * Company facts supplied by Qtonz (2026-12-12). The milestone wording is Qtonz's own
 * ("Our story, a timeline of our journey"); only spelling and punctuation were tidied.
 * More milestones will be added by Qtonz later.
 */
export const MILESTONES: Milestone[] = [
  {
    period: "2012",
    title: "Dare to Dream",
    text: "First think, second dream, third believe, and finally dare. Piyush Kasundra dares to chase his dream by founding Qtonz as an IT company with just one Qtonzee.",
  },
  {
    period: "2013",
    title: "Journey Started",
    text: "Qtonz begins with three visionaries in a closet-sized place at Decora Square, Rajkot. Qtonzee count: 3+.",
  },
  {
    period: "2014",
    title: "Establish Trust",
    text: "Without trust, there is no reason to continue. After establishment, we increased our staff day by day. Qtonzee count: 15+.",
  },
  {
    period: "2015",
    title: "Hiring Top Talents",
    text: "We doubled our strength by sourcing, engaging and hiring young talents through our campus placement drives. Qtonzee count: 30+.",
  },
  {
    period: "2016",
    title: "Significant Growth",
    text: "Over time the company has grown substantially, and one of our trendy Android apps crossed 10M+ installations.",
  },
  {
    period: "2017",
    title: "Rapid Evolution",
    text: "Considering the speedy development, we expanded our roots by setting up another branch in Surat. Qtonzee count: 60+.",
  },
  {
    period: "2018",
    title: "Addicted to Better",
    text: "Moved to our new customized dream office premises, Qtonz Hub, at Raiya Road, Rajkot. Qtonzee count: 80+.",
  },
  {
    period: "2019",
    title: "Historic Milestone",
    text: "A breathtaking transformation from Qtonz Infosoft to Qtonz Infosoft Private Limited. Qtonzee count: 90+.",
  },
  {
    period: "2020",
    title: "Transformed Digitally",
    text: "We took on the challenge of work from home and kept the company running successfully during the pandemic. We also enlarged Qtonz by opening the Jaipur branch. Qtonzee count: 100+.",
  },
  {
    period: "2021",
    title: "Incredible Expansion",
    text: "Games will dominate the entire industry in the upcoming years. So, by examining gaming needs, we created a Game Studio in Ahmedabad. Qtonzee count: 125+.",
  },
];

/** The two main branches today. */
export const LOCATIONS: OfficeLocation[] = [
  {
    name: "Rajkot, India",
    detail: "Headquarters · Qtonz Infosoft Pvt. Ltd.",
    company: "Qtonz Infosoft Pvt. Ltd.",
    coordinates: { lat: 22.3, lon: 70.8 },
  },
  {
    name: "Hanoi, Vietnam",
    detail: "Qtonz Technology Global",
    company: "Qtonz Technology Global",
    coordinates: { lat: 21.03, lon: 105.85 },
  },
];

/**
 * Official partners. Google is the only one. No relationship details or logo were
 * supplied, so none are written or shown.
 */
export const PARTNERS: Partner[] = [
  {
    slug: "google",
    name: "Google",
    category: "Official partner",
    description: "Official partner of Qtonz.",
  },
];

/** What Qtonz works on. */
export const FOCUS = "We work in two major areas: mobile applications and games.";

/** Official social channels, supplied by Qtonz (2026-12-15). Tracking parameters removed. */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/qtonzinfosoft/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/qtonz-infosoft-pvt-ltd/" },
  { label: "Facebook", href: "https://www.facebook.com/Qtonz/" },
];

/** Public contact details for the Rajkot headquarters, supplied by Qtonz (2026-12-15). */
/**
 * Google rating shown in the footer badge, from the Qtonz Infosoft Pvt. Ltd. Google
 * listing as supplied by Qtonz (2026-12-17). It does not update itself: change it here
 * when the listing changes.
 */
export const GOOGLE_REVIEWS = {
  rating: 4.9,
  count: 1271,
  href: "https://www.google.com/maps/search/?api=1&query=Qtonz+Infosoft+Pvt.+Ltd.+Rajkot",
} as const;

export const CONTACT = {
  email: "hr@qtonz.com",
  /** As Qtonz writes it; the link dials the international form. */
  phone: "099982 83332",
  phoneHref: "tel:+919998283332",
  address: [
    "Qtonz Infosoft Pvt. Ltd.",
    "Diva Heights, Kalavad Road, Kankot Patiya",
    "Near Iskcon Temple, Rajkot - 360005",
    "Gujarat, India",
  ],
} as const;

export const CONTACT_CHANNELS: Fact[] = [
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
  { label: "Address", value: CONTACT.address.join(", ") },
];
