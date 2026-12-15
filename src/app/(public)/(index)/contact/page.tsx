import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/media/MediaFrame";
import { Marquee } from "@/components/motion/Marquee";
import { PageTransition } from "@/components/motion/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/page/PageHero";
import { InquiryForm } from "@/components/sections/contact/InquiryForm";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Diamond } from "@/components/ui/icons";
import { getContactChannels, getSocialLinks } from "@/lib/content";
import { OFFICE } from "@/lib/content/office";
import { BRAND, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Start a conversation with Qtonz.",
  path: "/contact",
});

export default async function ContactPage() {
  const [channels, socials] = await Promise.all([getContactChannels(), getSocialLinks()]);
  return (
    <PageTransition>
      <PageHero
        index="08"
        eyebrow="Contact"
        title="Let’s create what’s next."
        intro="Tell us what you are working on."
        className="bg-aurora"
      >
        <Marquee duration={40} className="mt-section-sm opacity-15" reverse>
          <span
            aria-hidden
            className="flex items-center gap-10 pr-10 font-display-wide text-display-lg font-bold uppercase"
          >
            {BRAND.tagline} <Diamond className="size-8" />
          </span>
        </Marquee>
      </PageHero>

      <Section theme="light" aria-labelledby="form-title">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="form-title" className="mb-12 font-display-wide text-display-md font-semibold uppercase">
              Send an inquiry
            </h2>
            <InquiryForm />
          </div>

          <aside aria-labelledby="channels-title" className="lg:col-span-4 lg:col-start-9">
            <h2 id="channels-title" className="mb-6 text-label-mono text-muted">
              Direct contact
            </h2>
            {channels.length ? (
              <Reveal as="dl" stagger>
                {channels.map((c) => (
                  <div key={c.label} data-reveal-item className="border-t border-line py-5 last:border-b">
                    <dt className="text-label-mono text-[0.6rem] text-muted">{c.label}</dt>
                    <dd
                      className={
                        c.value.length > 40
                          ? "mt-2 max-w-xs leading-relaxed text-fg"
                          : "mt-2 flex flex-wrap items-center gap-3 font-display-normal text-subheading font-semibold"
                      }
                    >
                      {c.isPlaceholder ? (
                        <Badge tone="placeholder">{c.value}</Badge>
                      ) : c.href ? (
                        <a href={c.href} className="transition-colors hover:text-accent">
                          {c.value}
                        </a>
                      ) : (
                        c.value
                      )}
                    </dd>
                  </div>
                ))}
              </Reveal>
            ) : (
              <EmptyState title="Contact details are being verified." className="md:flex-col md:items-start">
                Verified email, phone and address details appear here once confirmed.
              </EmptyState>
            )}

            {socials.length ? (
              <>
                <h2 className="mt-12 mb-4 text-label-mono text-muted">Social</h2>
                <ul className="flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <li key={s.label}>
                      {s.href ? (
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center rounded-full border border-line px-4 text-sm transition-colors hover:border-accent hover:text-accent"
                        >
                          {s.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Badge tone="placeholder">{s.label} · pending</Badge>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <div className="mt-12">
              <MediaFrame
                media={OFFICE.reception}
                ratio="4 / 3"
                reveal="up"
                rounded="rounded-lg"
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
            </div>
          </aside>
        </div>
      </Section>
    </PageTransition>
  );
}
