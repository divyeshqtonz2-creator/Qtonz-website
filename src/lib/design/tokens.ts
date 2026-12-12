/**
 * Token manifest for documentation/demo UIs. globals.css is the source of truth;
 * tests/unit/design-tokens.test.ts fails if these values drift from it.
 */
export interface ColorToken {
  token: string;
  hex: string;
  role: string;
}

export const PALETTE: Record<"primary" | "secondary" | "accent", ColorToken[]> = {
  primary: [
    { token: "void", hex: "#050607", role: "Deepest immersive background, overlays" },
    { token: "ink", hex: "#0a0b0d", role: "Base dark environment" },
    { token: "charcoal", hex: "#15171b", role: "Raised dark surfaces" },
    { token: "graphite", hex: "#24272d", role: "Dividers, quiet fills" },
    { token: "steel", hex: "#3a3f47", role: "Strong lines on dark" },
  ],
  secondary: [
    { token: "mist", hex: "#8b9099", role: "Secondary text on dark" },
    { token: "fog", hex: "#c9ccd1", role: "Soft text, borders on light" },
    { token: "stone", hex: "#e4e2da", role: "Light dividers" },
    { token: "bone", hex: "#f3f2ed", role: "Light editorial environment" },
    { token: "paper", hex: "#fafaf7", role: "Raised light surfaces" },
  ],
  accent: [
    { token: "volt", hex: "#c8f43a", role: "Signature — active, alive, primary CTA" },
    { token: "volt-deep", hex: "#8fb514", role: "Volt for marks on light" },
    { token: "pulse", hex: "#2f6bff", role: "Electric blue — data, infra, links" },
    { token: "pulse-deep", hex: "#1838a8", role: "Blue text on light" },
    { token: "pulse-soft", hex: "#8fb0ff", role: "Blue text on dark" },
    { token: "signal", hex: "#ffb547", role: "Status — beta / pending / placeholder" },
    { token: "danger", hex: "#ff5a4f", role: "Errors, destructive actions" },
  ],
};

export const TYPE_SCALE = [
  { token: "display-2xl", sample: "Trust", note: "64 → 240px · short hero statements only" },
  { token: "display-xl", sample: "We build", note: "52 → 176px · page heroes" },
  { token: "display-lg", sample: "Ideas become products", note: "42 → 120px · section titles" },
  { token: "display-md", sample: "The people behind the vision", note: "32 → 76px · sub-sections" },
  { token: "heading", sample: "Infrastructure explorer", note: "24 → 40px · component titles" },
  { token: "subheading", sample: "Connected with purpose", note: "19 → 26px" },
  {
    token: "lead",
    sample: "Building products, creating possibilities and shaping digital experiences.",
    note: "18 → 22px · intros",
  },
  {
    token: "body",
    sample: "Readable long-form copy set in Inter with generous leading for comfortable reading across devices.",
    note: "16 → 17px · paragraphs",
  },
  { token: "label", sample: "01 / Products", note: "11px mono · indices, meta" },
] as const;

export const RADII = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
export const SHADOWS = ["e1", "e2", "e3", "deep", "glow-volt", "glow-pulse"] as const;
