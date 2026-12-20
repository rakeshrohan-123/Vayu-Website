import { ArrowRight, Check } from "lucide-react";
import { ProductMotif } from "@/components/brand/product-motifs";
import { CapabilityGrid } from "@/components/marketing/capability-grid";
import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq-list";
import { PageHero } from "@/components/marketing/page-hero";
import { ProcessSteps } from "@/components/marketing/process-steps";
import { ProductCard } from "@/components/marketing/product-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProduct } from "@/content/products";
import type { Product } from "@/content/types";
import { cn } from "@/lib/utils";

export function ProductDetail({ product }: { product: Product }) {
  const related = product.related
    .map((slug) => getProduct(slug))
    .filter((item): item is Product => Boolean(item));

  return (
    <>
      <PageHero
        eyebrow={product.category}
        title={product.headline}
        description={product.lede}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
        actions={
          <>
            <ButtonLink href="/contact">
              Talk to us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/products" variant="secondary">
              All products
            </ButtonLink>
          </>
        }
        aside={
          <div className="overflow-hidden rounded-lg border border-line bg-mist p-6 text-navy/40">
            <ProductMotif kind={product.icon} />
            <p className="mt-4 border-t border-line pt-4 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">
              A Vayu Technologies product
            </p>
          </div>
        }
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <SectionHeading eyebrow="Overview" title="What it is." />
          <div className="prose-vayu max-w-2xl">
            {product.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="Capabilities"
          title="What the product brings together."
          description="A practical view of the platform's focus areas."
        />
        <div className="mt-10">
          <CapabilityGrid items={product.capabilities} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Where it fits" title="Who it is designed for." />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {product.audiences.map((audience) => (
                <li
                  key={audience}
                  className="flex items-center gap-3 py-4 text-sm text-ink"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-soft text-blue-ink">
                    <Check className="h-3 w-3" aria-hidden="true" strokeWidth={2.5} />
                  </span>
                  {audience}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-mist p-6 sm:p-8">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-blue-ink">
              Start with a conversation
            </p>
            <h3 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.03em] text-navy">
              Bring us the workflow, not just the wish.
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              A useful first discussion covers the problem, who is involved, what
              data exists and what a good outcome would look like.
            </p>
            <ButtonLink href="/contact" className="mt-6 w-full">
              Discuss {product.name}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="Approach"
          title="A measured way from idea to use."
        />
        <div className="mt-10">
          <ProcessSteps steps={product.approach} />
        </div>
      </Section>

      <Section tone="navy">
        <SectionHeading
          eyebrow="Principles"
          title="Responsible by design."
          description="The assumptions we bring to product work, especially where real decisions and real people are involved."
          tone="light"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {product.principles.map((principle, index) => (
            <div
              key={principle}
              className={cn(
                "flex gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-5",
              )}
            >
              <span className="font-display text-xs font-bold tracking-[0.16em] text-blue-200">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-6 text-white/70">{principle}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Questions"
            title="Good to know."
            description="A few details that come up in early conversations."
          />
          <FaqList faqs={product.faqs} />
        </div>
      </Section>

      {related.length > 0 ? (
        <Section tone="mist">
          <SectionHeading eyebrow="Related products" title="Explore the family." />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </Section>
      ) : null}

      <CtaBand
        title={`Explore ${product.name} with us.`}
        description="Tell us about your team and the problem you want to solve. We will take it from there."
        secondaryLabel="All products"
        secondaryHref="/products"
      />
    </>
  );
}
