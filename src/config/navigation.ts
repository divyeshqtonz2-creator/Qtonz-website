import { isRouteBuilt } from "@/config/routes";

/**
 * Primary navigation. `available` is derived from the route registry, so the menu never
 * links to a route that doesn't exist (unbuilt items render as non-interactive
 * "In build" entries). From the Control Center stage, labels/order/visibility come
 * from the NavigationItem table; this file stays as the typed default.
 */
export interface NavItem {
  label: string;
  href: string;
  description: string;
  available: boolean;
}

const ITEMS: Array<Omit<NavItem, "available">> = [
  { label: "Home", href: "/", description: "Enter the Living Ecosystem." },
  {
    label: "Products",
    href: "/products",
    description: "Products designed, built and owned by Qtonz.",
  },
  { label: "Partners", href: "/partners", description: "Our verified official business partners." },
  {
    label: "Infrastructure",
    href: "/infrastructure",
    description: "The technology environment behind our work.",
  },
  {
    label: "Culture",
    href: "/culture",
    description: "Festivals, sports, events and everyday life at Qtonz.",
  },
  { label: "Leadership", href: "/leadership", description: "The people behind the vision." },
  { label: "Insights", href: "/insights", description: "Ideas worth exploring." },
  { label: "About Qtonz", href: "/about", description: "Our journey and our global presence." },
  { label: "Contact", href: "/contact", description: "Let’s create what’s next." },
];

export const PRIMARY_NAV: NavItem[] = ITEMS.map((item) => ({ ...item, available: isRouteBuilt(item.href) }));
