/**
 * Primary navigation. `available` flips to true as each page ships, so the menu never
 * links to a route that doesn't exist yet (unbuilt items render as non-interactive
 * "In build" entries). From the Control Center stage, labels/order/visibility come
 * from the NavigationItem table; this file stays as the typed default.
 */
export interface NavItem {
  label: string;
  href: string;
  description: string;
  available: boolean;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/", description: "Enter the Living Ecosystem.", available: true },
  {
    label: "Products",
    href: "/products",
    description: "Products designed, built and owned by Qtonz.",
    available: false,
  },
  { label: "Partners", href: "/partners", description: "Our verified official business partners.", available: false },
  {
    label: "Infrastructure",
    href: "/infrastructure",
    description: "The technology environment behind our work.",
    available: false,
  },
  {
    label: "Culture",
    href: "/culture",
    description: "Festivals, sports, events and everyday life at Qtonz.",
    available: false,
  },
  { label: "Leadership", href: "/leadership", description: "The people behind the vision.", available: false },
  { label: "Insights", href: "/insights", description: "Ideas worth exploring.", available: false },
  { label: "About Qtonz", href: "/about", description: "Our journey and our global presence.", available: false },
  { label: "Contact", href: "/contact", description: "Let’s create what’s next.", available: false },
];
