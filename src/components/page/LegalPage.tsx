import { Section } from "@/components/layout/Section";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHero } from "@/components/page/PageHero";
import { SampleNote } from "@/components/page/SampleNote";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import type { LegalDocument } from "@/lib/content/types";

const anchor = (i: number) => `section-${i + 1}`;

/**
 * Shared template for the legal documents: a sticky contents list beside numbered
 * sections. When no approved document exists the page says so — no legal wording is
 * invented.
 */
export function LegalPage({ title, doc }: { title: string; doc: LegalDocument | null }) {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Legal"
        title={title}
        size="lg"
        theme="light"
        crumbs={[{ label: "Home", href: "/" }, { label: title }]}
        intro={doc ? doc.updatedLabel : undefined}
        aside={
          doc?.isPlaceholder ? <SampleNote>Draft template · not legal text · never published</SampleNote> : undefined
        }
      />
      <Section theme="light" spacing="none" className="pb-section" aria-labelledby="page-title">
        <div className="container-site">
          {doc ? (
            <div className="grid gap-12 border-t border-line pt-12 lg:grid-cols-12">
              <nav aria-label="On this page" className="lg:col-span-4">
                <ol className="lg:sticky lg:top-[calc(var(--spacing-header)+1rem)]">
                  {doc.sections.map((s, i) => (
                    <li key={s.heading}>
                      <a
                        href={`#${anchor(i)}`}
                        className="flex gap-4 border-b border-line py-3 text-muted transition-colors hover:text-fg"
                      >
                        <span className="text-label-mono text-[0.6rem]">{String(i + 1).padStart(2, "0")}</span>
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="flex flex-col gap-14 lg:col-span-7 lg:col-start-6">
                {doc.sections.map((s, i) => (
                  <section
                    key={s.heading}
                    id={anchor(i)}
                    aria-labelledby={`${anchor(i)}-title`}
                    className="scroll-mt-28"
                  >
                    <h2 id={`${anchor(i)}-title`} className="font-display-normal text-heading font-semibold">
                      <span className="mr-4 text-label-mono text-muted">{String(i + 1).padStart(2, "0")}</span>
                      {s.heading}
                    </h2>
                    {s.paragraphs.map((p, n) => (
                      <p key={n} className="mt-4 text-lead text-muted">
                        {p}
                      </p>
                    ))}
                  </section>
                ))}
              </div>
            </div>
          ) : (
            <EmptyState title={`The ${title} is being prepared.`}>
              The approved document will be published here. For questions in the meantime, contact Qtonz.
            </EmptyState>
          )}
          <div className="mt-section-sm">
            <Button href="/contact" variant="inverse" arrow>
              Contact Qtonz
            </Button>
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
