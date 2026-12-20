import { ArrowRight } from "lucide-react";
import { ProductMotif } from "@/components/brand/product-motifs";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { products } from "@/content/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Products",
  description:
    "Vayu technology products: the Vayu BFSI Agent Platform for banking and financial services, Vayu Voice.ai for AI voice agents and telephony, and Vayu Learning.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Applied AI, built around real workflows."
        description="Three products, each starting from a practical problem: financial services work, voice conversations and learning that lasts."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        actions={
          <>
            <ButtonLink href="/contact">
              Discuss a product
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore services
            </ButtonLink>
          </>
        }
      />

      <Section>
        <div className="space-y-16 lg:space-y-24">
          {products.map((product, index) => (
            <article
              key={product.slug}
              className="grid gap-8 border-t border-line pt-10 lg:grid-cols-2 lg:items-center lg:gap-16"
            >
              <div
                className={
                  index % 2 === 1
                    ? "lg:order-2"
                    : undefined
                }
              >
                <div className="overflow-hidden rounded-lg border border-line bg-mist p-6 text-navy/40 sm:p-10">
                  <ProductMotif kind={product.icon} />
                </div>
              </div>
              <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-blue-ink">
                  {product.category}
                </p>
                <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-navy sm:text-4xl">
                  {product.name}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                  {product.summary}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {product.capabilities.slice(0, 3).map((capability) => (
                    <li
                      key={capability.title}
                      className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink/75"
                    >
                      {capability.title}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={`/products/${product.slug}`}
                  variant="secondary"
                  className="mt-7"
                >
                  Explore {product.name}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="How we build"
          title="Specific problems, careful adoption."
          description="Our products are designed to be introduced into real operations, not dropped into them."
        />
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {[
            {
              title: "Start with the workflow",
              description:
                "Understand the task, the data and the people accountable for the outcome.",
            },
            {
              title: "Keep the human decision",
              description:
                "Automate defined parts of the work and keep judgement where it belongs.",
            },
            {
              title: "Measure before expanding",
              description:
                "Agree what success looks like, review real usage and widen scope with evidence.",
            },
          ].map((item, index) => (
            <div key={item.title} className="border-t border-line pt-5">
              <span className="font-display text-[0.68rem] font-bold tracking-[0.18em] text-blue-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        title="See which product fits your problem."
        description="Tell us what you are trying to improve. We will be straightforward about where a product helps and where a service engagement is the better starting point."
        secondaryLabel="Explore services"
        secondaryHref="/services"
      />
    </>
  );
}
