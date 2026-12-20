import { ArrowRight } from "lucide-react";
import { WindMark } from "@/components/brand/wind-lines";
import { CapabilityGrid } from "@/components/marketing/capability-grid";
import { CheckList } from "@/components/marketing/check-list";
import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq-list";
import { PageHero } from "@/components/marketing/page-hero";
import { ProcessSteps } from "@/components/marketing/process-steps";
import { ServiceCard } from "@/components/marketing/service-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getService } from "@/content/services";
import type { Service } from "@/content/types";

export function ServiceDetail({ service }: { service: Service }) {
  const related = service.related
    .map((slug) => getService(slug))
    .filter((item): item is Service => Boolean(item));

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.headline}
        description={service.lede}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        actions={
          <>
            <ButtonLink href="/contact">
              Discuss this service
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              All services
            </ButtonLink>
          </>
        }
        aside={
          <div className="relative overflow-hidden rounded-lg border border-line bg-mist p-6">
            <WindMark className="h-6 w-9 text-blue-ink" />
            <p className="mt-5 font-display text-sm font-bold uppercase tracking-[0.16em] text-navy">
              Vayu Technologies
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Three connected pillars: business services, technology products
              and learning.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Services", "Products", "Learning"].map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full border border-line bg-white px-3 py-1 text-[0.68rem] font-medium text-ink/70"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        }
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <SectionHeading eyebrow="Overview" title="Practical support, agreed in detail." />
          <div className="prose-vayu max-w-2xl">
            {service.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="What we do"
          title="Capabilities"
          description="The work is shaped around your process, tools and standards. These are the areas we can cover."
        />
        <div className="mt-10">
          <CapabilityGrid items={service.capabilities} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Deliverables"
              title="What an engagement can produce."
            />
            <CheckList
              className="mt-8 sm:grid-cols-1"
              items={service.deliverables}
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Engagement models"
              title="Shape the support around your needs."
            />
            <div className="mt-8 divide-y divide-line border-y border-line">
              {service.engagement.map((model, index) => (
                <div key={model.title} className="flex gap-4 py-5">
                  <span className="font-display text-xs font-bold tracking-[0.16em] text-blue-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy">
                      {model.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted">
                      {model.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="Who it's for"
          title="Built for teams with real work to do."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {service.audiences.map((audience, index) => (
            <div
              key={audience.title}
              className="rounded-lg border border-line bg-white p-6"
            >
              <span className="font-display text-[0.68rem] font-bold tracking-[0.18em] text-blue-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-navy">
                {audience.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {audience.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="How we work"
          title="A clear process from first conversation to review."
        />
        <div className="mt-10">
          <ProcessSteps steps={service.process} />
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Questions"
            title="Good to know."
            description="A few details that come up before an engagement begins."
          />
          <FaqList faqs={service.faqs} />
        </div>
      </Section>

      {related.length > 0 ? (
        <Section>
          <SectionHeading eyebrow="Related" title="Keep exploring." />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </Section>
      ) : null}

      <CtaBand
        title={`Ready to talk about ${service.title.toLowerCase()}?`}
        description="Share your context and what you need. We will use it to prepare a useful first conversation."
        secondaryLabel="All services"
        secondaryHref="/services"
      />
    </>
  );
}
