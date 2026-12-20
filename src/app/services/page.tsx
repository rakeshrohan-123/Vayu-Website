import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import { ServiceCard } from "@/components/marketing/service-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Business services and learning from Vayu Technologies: bookkeeping and accounting support, telecalling and BPO, technology training, corporate workshops and career mentorship.",
  path: "/services",
});

const businessServices = services.filter(
  (service) => service.category === "Business services",
);
const learningServices = services.filter(
  (service) => service.category === "Learning",
);

const engagementNotes = [
  {
    title: "Scope agreed up front",
    description:
      "Responsibilities, timelines, access and review points are documented before delivery starts.",
  },
  {
    title: "Security by habit",
    description:
      "Sensitive data is handled with limited access and agreed retention practices.",
  },
  {
    title: "Clear handover",
    description:
      "Work comes back with context, not just output, so your team can act on it.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Support for the work that keeps a business moving."
        description="Two connected practices: business services that keep operations running, and learning that helps people and teams build what comes next."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        aside={
          <div className="rounded-lg border border-line bg-mist p-6">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
              On this page
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="#business-services"
                  className="flex items-center justify-between gap-4 text-navy hover:text-blue-ink"
                >
                  Business services
                  <ArrowUpRight className="h-4 w-4 text-blue-ink" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="#learning"
                  className="flex items-center justify-between gap-4 text-navy hover:text-blue-ink"
                >
                  Learning
                  <ArrowUpRight className="h-4 w-4 text-blue-ink" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        }
      />

      <Section id="business-services">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow="Business services"
            title="Dependable capacity for daily operations."
          />
          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            From the books to the customer conversation, we support the
            repeatable work that a business cannot afford to get wrong.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {businessServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <Section tone="mist" id="learning">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow="Learning"
            title="Training that ends with something built."
          />
          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            For individuals and teams: structured programs, focused workshops
            and mentorship that connects learning to the next decision.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {learningServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Working together"
          title="What you can expect from an engagement."
        />
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {engagementNotes.map((note, index) => (
            <div key={note.title} className="border-t border-line pt-5">
              <span className="font-display text-[0.68rem] font-bold tracking-[0.18em] text-blue-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-navy">
                {note.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {note.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Not sure which service fits?"
        description="Describe the problem rather than the label. We will help you find the right starting point."
        secondaryLabel="Explore products"
        secondaryHref="/products"
      />
    </>
  );
}
