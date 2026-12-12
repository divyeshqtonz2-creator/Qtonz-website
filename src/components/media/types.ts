/** Media descriptors shared by MediaFrame, Gallery and Lightbox. */
export type MediaItem =
  | {
      type: "image";
      src: string;
      alt: string;
      width?: number;
      height?: number;
      caption?: string;
      isPlaceholder?: boolean;
    }
  | { type: "video"; src: string; poster?: string; alt: string; caption?: string; isPlaceholder?: boolean }
  | { type: "placeholder"; seed: number; alt: string; caption?: string };

export const isPlaceholderMedia = (m: MediaItem) => m.type === "placeholder" || Boolean(m.isPlaceholder);
