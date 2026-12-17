import type { ComponentType, SVGProps } from "react";
import { Badge } from "@/components/ui/Badge";
import { FacebookIcon, InstagramIcon, LinkedInIcon, Star, YouTubeIcon } from "@/components/ui/icons";
import { GOOGLE_REVIEWS } from "@/lib/content/company";
import type { SocialLink } from "@/lib/content/types";

const ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YouTubeIcon,
};

/** Google's wordmark colours, letter by letter. */
const GOOGLE = [
  ["G", "#4285F4"],
  ["o", "#EA4335"],
  ["o", "#FBBC05"],
  ["g", "#4285F4"],
  ["l", "#34A853"],
  ["e", "#EA4335"],
] as const;

/**
 * Footer "follow us" block: outlined round social buttons and a "Reviewed on Google"
 * badge that opens the Google listing. Only social channels with a verified link are
 * shown; the rating is the figure Qtonz supplied (lib/content/company).
 */
export function FooterConnect({ socials }: { socials: SocialLink[] }) {
  const { rating, count, href } = GOOGLE_REVIEWS;
  const reviews = count.toLocaleString("en-US");
  return (
    <div data-footer-connect className="flex flex-col items-start gap-8">
      {socials.length ? (
        <ul aria-label="Social media" className="flex flex-wrap gap-3">
          {socials.map((s) => {
            const Icon = ICONS[s.label.toLowerCase()];
            return (
              <li key={s.label}>
                {s.href && !s.isPlaceholder ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    title={s.label}
                    className="grid size-12 place-items-center rounded-full border border-white/25 text-fog transition-[color,border-color,background-color,translate] duration-300 hover:-translate-y-0.5 hover:border-volt hover:bg-volt/10 hover:text-volt"
                  >
                    {Icon ? <Icon className="size-5" /> : <span className="text-xs">{s.label.slice(0, 2)}</span>}
                  </a>
                ) : (
                  <span className="flex items-center gap-2 text-mist">
                    {s.label} <Badge tone="placeholder">Pending</Badge>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-google-reviews
        aria-label={`Reviewed on Google: ${rating} out of 5 stars from ${reviews} reviews (opens in a new tab)`}
        className="group flex items-end gap-5 rounded-2xl border border-transparent p-1 transition-colors duration-300 hover:border-white/10"
      >
        <span aria-hidden className="flex flex-col">
          <span className="text-[0.62rem] font-medium tracking-[0.14em] text-fog uppercase">Reviewed on</span>
          <span className="mt-0.5 font-sans text-[2.1rem] leading-none font-medium tracking-[-0.04em]">
            {GOOGLE.map(([letter, color], i) => (
              <span key={i} style={{ color }}>
                {letter}
              </span>
            ))}
          </span>
        </span>
        <span aria-hidden className="flex flex-col gap-1.5 pb-0.5">
          <span className="flex items-center gap-2">
            <span className="text-base leading-none font-semibold text-bone">{rating.toFixed(1)}</span>
            <span className="flex gap-0.5 text-[#ffb020]">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className={i < Math.round(rating) ? "size-[1.15rem]" : "size-[1.15rem] opacity-25"} />
              ))}
            </span>
          </span>
          <span className="text-xs tracking-[0.12em] text-fog uppercase">{reviews} reviews</span>
        </span>
      </a>
    </div>
  );
}
