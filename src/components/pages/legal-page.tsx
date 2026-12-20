import type { ReactNode } from "react";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/ui/section";

export type LegalSection = {
  title: string;
  body: ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: title },
        ]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
              Last updated
            </p>
            <p className="mt-1 text-sm text-ink">{updated}</p>
            <nav aria-label="On this page" className="mt-6 hidden lg:block">
              <ul className="space-y-2 border-l border-line pl-4 text-sm">
                {sections.map((section, index) => (
                  <li key={section.title}>
                    <a
                      href={`#section-${index + 1}`}
                      className="text-muted transition-colors hover:text-blue-ink"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="prose-vayu max-w-3xl">
            {sections.map((section, index) => (
              <section
                key={section.title}
                id={`section-${index + 1}`}
                aria-labelledby={`section-${index + 1}-heading`}
                className="scroll-mt-28"
              >
                <h2 id={`section-${index + 1}-heading`}>{section.title}</h2>
                {section.body}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
