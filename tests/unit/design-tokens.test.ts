import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PALETTE } from "@/lib/design/tokens";
import { contrastRatio, wcagLevel } from "@/lib/utils/contrast";

const css = readFileSync("src/styles/globals.css", "utf8");

describe("design tokens", () => {
  it("manifest matches globals.css", () => {
    for (const t of Object.values(PALETTE).flat()) {
      const m = css.match(new RegExp(`--color-${t.token}:\\s*(#[0-9a-fA-F]{6})`));
      expect(m?.[1]?.toLowerCase(), t.token).toBe(t.hex.toLowerCase());
    }
  });

  it("core text pairings meet WCAG AA", () => {
    expect(contrastRatio("#f3f2ed", "#050505")).toBeGreaterThan(15); // bone on ink
    expect(contrastRatio("#8b9099", "#0b0b0c")).toBeGreaterThanOrEqual(4.5); // mist on the lifted black
    expect(contrastRatio("#000000", "#ff6a00")).toBeGreaterThanOrEqual(7); // black on orange (CTA, contact)
    expect(contrastRatio("#ff6a00", "#050505")).toBeGreaterThanOrEqual(4.5); // orange text on ink
    expect(contrastRatio("#ffb680", "#050505")).toBeGreaterThanOrEqual(4.5); // soft orange on ink
  });

  it("classifies contrast levels", () => {
    expect(wcagLevel(21)).toBe("AAA");
    expect(wcagLevel(5)).toBe("AA");
    expect(wcagLevel(3.2)).toBe("AA Large");
    expect(wcagLevel(2)).toBe("Fail");
  });
});
