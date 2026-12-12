import type { MediaItem } from "@/components/media/types";
import type {
  AboutContent,
  Article,
  CultureEvent,
  Fact,
  Leader,
  LegalDocument,
  Milestone,
  OfficeLocation,
  Partner,
  Product,
  SocialLink,
} from "@/lib/content/types";

/**
 * Clearly labelled SAMPLE records used only for design review (placeholder preview).
 * Nothing here is a statement about Qtonz: names are generic ("Sample Product A"),
 * dates are "pending", and all media is generative placeholder art.
 */
export const ph = (seed: number, alt: string, caption?: string): MediaItem => ({
  type: "placeholder",
  seed,
  alt,
  caption,
});
export const pad = (n: number) => String(n).padStart(2, "0");
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export const CULTURE_CATEGORIES = [
  "Festivals & Celebrations",
  "Sports & Competitions",
  "Company Events",
  "Team Activities",
  "Office Life",
  "Birthdays & Anniversaries",
  "Product Lab & Learning",
  "Special Experiences",
] as const;

/** Blog categories named in the brief (also seeded in the database). */
export const BLOG_CATEGORIES = [
  "Technology",
  "Product Innovation",
  "AI and Emerging Technology",
  "Engineering",
  "Company News",
  "Culture and Events",
  "Industry Insights",
] as const;

const SAMPLE_TEXT = "Placeholder text. The real copy is written and approved by Qtonz in the Control Center.";

export function sampleProducts(): Product[] {
  const statuses = ["LIVE", "BETA", "IN_DEVELOPMENT", "LIVE"] as const;
  const accents = ["#c8f43a", "#2f6bff", "#ffb547", "#8fb0ff"];
  return (["A", "B", "C", "D"] as const).map((l, i) => ({
    slug: `sample-product-${l.toLowerCase()}`,
    name: `Sample Product ${l}`,
    tagline: "Placeholder record. The real product name and description come from the Control Center.",
    description: [SAMPLE_TEXT, "A second placeholder paragraph shows how longer descriptions are set."],
    category: "Category",
    platforms: ["Platform"],
    status: statuses[i]!,
    accent: accents[i]!,
    cover: ph(11 + i, `Sample Product ${l} preview`),
    screenshots: range(5).map((n) => ph(100 + i * 10 + n, `Sample Product ${l} screenshot ${pad(n + 1)}`)),
    features: range(4).map((n) => ({ title: `Feature ${pad(n + 1)}`, text: "Placeholder feature description." })),
    demo: ph(140 + i, `Sample Product ${l} demonstration`),
    isPlaceholder: true,
  }));
}

export function samplePartners(): Partner[] {
  return range(8).map((i) => ({
    slug: `partner-slot-${pad(i + 1)}`,
    name: `Partner slot ${pad(i + 1)}`,
    category: ["Category A", "Category B", "Category C"][i % 3]!,
    description: "Reserved for a verified partner. The relationship description is added after verification.",
    isPlaceholder: true,
  }));
}

export function sampleEvents(): CultureEvent[] {
  const years = ["Year 01", "Year 02", "Year 03"];
  return range(12).map((i) => {
    const title = `Sample moment ${pad(i + 1)}`;
    const category = CULTURE_CATEGORIES[i % 7]!;
    const year = years[i % years.length]!;
    return {
      slug: `sample-moment-${pad(i + 1)}`,
      title,
      category,
      year,
      dateLabel: `Date pending · ${year}`,
      summary: "Placeholder event. Real photographs, dates and captions are added by Qtonz.",
      cover: ph(50 + i, title, `${title} · ${category} · ${year}`),
      gallery: range(7).map((n) =>
        ph(200 + i * 10 + n, `${title} photo ${pad(n + 1)}`, `Placeholder caption ${pad(n + 1)}`),
      ),
      videos: [ph(330 + i, `${title} video`, "Video placeholder")],
      isPlaceholder: true,
    };
  });
}

export function sampleLeaders(): Leader[] {
  return range(6).map((i) => ({
    slug: `leader-placeholder-${pad(i + 1)}`,
    name: "Name pending",
    role: i < 3 ? "Board member · pending approval" : "Senior leadership · pending approval",
    group: i < 3 ? "board" : "senior",
    portrait: ph(70 + i, `Portrait placeholder ${pad(i + 1)}`),
    bio: [
      "Placeholder biography. The approved profile text is supplied by Qtonz.",
      "A second placeholder paragraph shows how a longer profile is set.",
    ],
    focus: ["Focus area pending", "Focus area pending"],
    isPlaceholder: true,
  }));
}

export function sampleArticles(): Article[] {
  return range(14).map((i) => {
    const n = pad(i + 1);
    return {
      slug: `sample-article-${n}`,
      title: `Sample article title ${n}`,
      // the first four match the homepage showcase order
      category:
        i < 4 ? ["Technology", "Product Innovation", "Engineering", "Company News"][i]! : BLOG_CATEGORIES[i % 7]!,
      excerpt: "Placeholder summary. Real articles are written and published from the Control Center.",
      dateLabel: "Date pending",
      cover: ph(80 + i, `Sample article ${n} cover`),
      body: [
        { type: "p", text: SAMPLE_TEXT },
        { type: "h2", text: "Sample section heading" },
        { type: "p", text: "Placeholder paragraph showing body text, line length and spacing for long-form reading." },
        { type: "quote", text: "Placeholder pull quote." },
        {
          type: "list",
          items: ["Placeholder list item one", "Placeholder list item two", "Placeholder list item three"],
        },
        { type: "media", media: ph(400 + i, `Sample article ${n} inline image`, "Placeholder image caption") },
        { type: "p", text: "A closing placeholder paragraph." },
      ],
      isPlaceholder: true,
    };
  });
}

export const sampleMilestones = (): Milestone[] =>
  range(5).map((i) => ({
    period: "Year pending",
    title: `Milestone ${pad(i + 1)}`,
    text: "Placeholder. Verified milestones are added by Qtonz before publishing.",
    isPlaceholder: true,
  }));

export const sampleLocations = (): OfficeLocation[] =>
  [1, 2].map((n) => ({ name: `Location ${pad(n)}`, detail: "Pending verification", isPlaceholder: true }));

export const sampleSocials = (): SocialLink[] =>
  [1, 2, 3].map((n) => ({ label: `Social link ${pad(n)}`, isPlaceholder: true }));

export const sampleAbout = (): Pick<AboutContent, "story" | "achievements"> & { facts: Fact[] } => ({
  story: [
    "Placeholder for the company story. The real story is written and approved by Qtonz.",
    "A second placeholder paragraph shows how the story continues across the column.",
  ],
  achievements: range(3).map((i) => ({
    title: `Achievement ${pad(i + 1)}`,
    detail: "Pending verification",
    isPlaceholder: true,
  })),
  facts: ["Founded", "Headquarters", "Team"].map((label) => ({
    label,
    value: "Pending verification",
    isPlaceholder: true,
  })),
});

export const sampleContactChannels = (): Fact[] =>
  ["Email", "Phone", "Address"].map((label) => ({ label, value: "Pending verification", isPlaceholder: true }));

const LEGAL_HEADINGS = {
  privacy: ["Information we collect", "How we use information", "Sharing and disclosure", "Your choices", "Contact"],
  terms: ["Using this website", "Intellectual property", "Third-party links", "Liability", "Changes to these terms"],
};
export const sampleLegal = (kind: keyof typeof LEGAL_HEADINGS, title: string): LegalDocument => ({
  title,
  updatedLabel: "Draft · not yet reviewed",
  sections: LEGAL_HEADINGS[kind].map((heading) => ({
    heading,
    paragraphs: ["Draft section. The final text is supplied and approved by Qtonz before publishing."],
  })),
  isPlaceholder: true,
});
