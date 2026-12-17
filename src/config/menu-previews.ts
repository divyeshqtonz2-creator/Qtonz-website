/**
 * Picture shown beside each menu entry on large screens (approved photographs only).
 * Products shows a grid of real product icons instead of a photograph.
 */
export const MENU_PREVIEWS: Record<string, { src: string } | { icons: string[] }> = {
  "/": { src: "/images/office/exterior-01.jpg" },
  "/products": {
    icons: [
      "arcanaveda-tarot-horoscope",
      "beely-story-maker-editor-app",
      "bible-tile-match",
      "callfilter-caller-id-block",
      "chatfori-ai-assistant-chat",
      "cleanvault-ai-storage-cleaner",
      "diceriot-roll-spin-challenge",
      "diffora-find-the-difference",
      "calc-currency-bmi-calculator",
    ].map((s) => `/images/products/${s}.webp`),
  },
  "/partners": { src: "/images/office/interior-10.jpg" },
  "/infrastructure": { src: "/images/office/interior-12.jpg" },
  "/culture": { src: "/images/culture/christmas-2022-01.jpg" },
  "/leadership": { src: "/images/leadership/piyush-kasundra.jpg" },
  "/insights": { src: "/images/office/interior-09.jpg" },
  "/about": { src: "/images/office/interior-01.jpg" },
  "/contact": { src: "/images/office/interior-11.jpg" },
};
