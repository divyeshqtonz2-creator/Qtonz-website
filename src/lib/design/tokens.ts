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
    { token: "void", hex: "#000000", role: "Deepest immersive background, overlays" },
    { token: "ink", hex: "#050505", role: "Base dark environment" },
    { token: "charcoal", hex: "#111112", role: "Raised dark surfaces" },
    { token: "graphite", hex: "#1c1c1e", role: "Dividers, quiet fills" },
    { token: "steel", hex: "#343437", role: "Strong lines on dark" },
  ],
  secondary: [
    { token: "mist", hex: "#8b9099", role: "Secondary text on dark" },
    { token: "fog", hex: "#c9ccd1", role: "Soft text, borders on light" },
    { token: "stone", hex: "#e4e2da", role: "Light dividers" },
    { token: "bone", hex: "#f3f2ed", role: "Light editorial environment" },
    { token: "paper", hex: "#fafaf7", role: "Raised light surfaces" },
  ],
  accent: [
    { token: "volt", hex: "#ff6a00", role: "Signature orange — active, alive, primary CTA" },
    { token: "volt-deep", hex: "#c24e00", role: "Deep orange for marks" },
    { token: "pulse", hex: "#ff8a2a", role: "Warm amber-orange — data, infra, links" },
    { token: "pulse-deep", hex: "#8f3a00", role: "Deep orange on light" },
    { token: "pulse-soft", hex: "#ffb680", role: "Soft orange text on dark" },
    { token: "signal", hex: "#ffd166", role: "Status — beta / pending / placeholder" },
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
