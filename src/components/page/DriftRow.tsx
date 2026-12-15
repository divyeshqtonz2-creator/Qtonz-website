import Image from "next/image";
import { ScrollSlide } from "@/components/motion/ScrollSlide";
import { cn } from "@/lib/utils/cn";

/**
 * Decorative rows of images that drift in opposite directions as the page scrolls
 * (product icons, photographs). The same content is always available, with proper
 * names and links, elsewhere on the page.
 */
export function DriftRows({
  images,
  shape = "icon",
  className,
}: {
  images: string[];
  shape?: "icon" | "photo";
  className?: string;
}) {
  if (images.length < 6) return null;
  const half = Math.ceil(images.length / 2);
  return (
    <div
      aria-hidden
      data-drift-rows
      className={cn(
        "flex flex-col gap-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] md:gap-6",
        className,
      )}
    >
      {[images.slice(0, half), images.slice(half)].map((row, r) => (
        <ScrollSlide key={r} from={r ? -30 : 0} to={r ? 0 : -30} className="flex w-max gap-4 md:gap-6">
          {row.map((src) => (
            <span
              key={src}
              className={cn(
                "relative block shrink-0 overflow-hidden bg-raised shadow-deep",
                shape === "icon" ? "size-16 rounded-[22%] md:size-24" : "h-36 w-52 rounded-2xl md:h-56 md:w-80",
              )}
            >
              <Image src={src} alt="" fill sizes={shape === "icon" ? "96px" : "320px"} className="object-cover" />
            </span>
          ))}
        </ScrollSlide>
      ))}
    </div>
  );
}
