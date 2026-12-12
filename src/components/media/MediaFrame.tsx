import Image from "next/image";
import type { ReactNode } from "react";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { PlaceholderArt } from "@/components/media/PlaceholderArt";
import { isPlaceholderMedia, type MediaItem } from "@/components/media/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

/**
 * Image/video container: fixed aspect ratio (no layout shift), optional mask reveal,
 * hover zoom, caption and an automatic "Placeholder" flag for non-final media.
 */
export function MediaFrame({
  media,
  ratio = "4 / 3",
  reveal = false,
  zoom = true,
  rounded = "rounded-md",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  caption = true,
  overlay,
  className,
}: {
  media: MediaItem;
  ratio?: string;
  reveal?: false | "up" | "down" | "left" | "right" | "diamond";
  zoom?: boolean;
  rounded?: string;
  sizes?: string;
  priority?: boolean;
  caption?: boolean;
  overlay?: ReactNode;
  className?: string;
}) {
  const body = (
    <div
      className={cn(
        "relative size-full",
        zoom && "transition-transform duration-[1.2s] ease-expo group-hover/media:scale-[1.06]",
      )}
    >
      {media.type === "image" ? (
        <Image src={media.src} alt={media.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : media.type === "video" ? (
        <video
          src={media.src}
          poster={media.poster}
          aria-label={media.alt}
          muted
          playsInline
          loop
          autoPlay
          preload="none"
          className="size-full object-cover"
        />
      ) : (
        <PlaceholderArt seed={media.seed} label={media.alt} />
      )}
    </div>
  );
  return (
    <figure className={cn("group/media", className)}>
      <div className={cn("relative overflow-hidden bg-raised", rounded)} style={{ aspectRatio: ratio }}>
        {reveal ? (
          <MaskReveal direction={reveal} className="absolute inset-0">
            {body}
          </MaskReveal>
        ) : (
          <div className="absolute inset-0">{body}</div>
        )}
        {overlay}
        {isPlaceholderMedia(media) ? (
          <Badge tone="placeholder" className="absolute top-3 left-3 bg-ink/70 backdrop-blur">
            Placeholder
          </Badge>
        ) : null}
      </div>
      {caption && media.caption ? <figcaption className="mt-3 text-sm text-muted">{media.caption}</figcaption> : null}
    </figure>
  );
}
