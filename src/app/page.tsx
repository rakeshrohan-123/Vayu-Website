import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { WindLines, WindMark } from "@/components/brand/wind-lines";
import { CtaBand } from "@/components/marketing/cta-band";
import { PillarGrid } from "@/components/marketing/pillar-grid";
import { ProductCard } from "@/components/marketing/product-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { products } from "@/content/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: `${siteConfig.name} — Technology. People. Possibilities.`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
  keywords: [
    "Vayu Technologies",
    "business services",
    "BPO",
    "bookkeeping",
    "AI agents",
    "BFSI",
    "voice AI",
    "technology training",
  ],
});

const pillars = [
  {
    title: "Business Services",
    description: "Bookkeeping, telecalling and BPO support for daily operations.",
  },
  {
    title: "Technology Products",
    description: "Applied AI platforms for BFSI, voice and learning.",
  },
  {
    title: "Learning",
    description: "Training, workshops and mentorship for people and teams.",
  },
];

const learningTopics = [
  "Python",
  "AI & machine learning",
  "Generative AI & LLMs",
  "RAG & AI agents",
  "Full-stack development",
  "Cloud & deployment",
];

const workingPrinciples = [
  {
    title: "Understand the work",
    description:
      "We start with the process, the people and the constraints, not a template.",
  },
  {
    title: "Design the engagement",
    description:
      "Scope, access, review points and success criteria are agreed before delivery begins.",
  },
  {
    title: "Deliver and review",
    description:
      "Work is handed back with context, and what we learn is used to improve the next cycle.",
  },
];

function CapabilityPanel() {
  return (
    <div className="relative mx-auto max-w-md lg:ml-auto">
      <div
        aria-hidden="true"
        className="absolute -inset-5 -z-10 rounded-2xl bg-mist"
      />
      <div className="rounded-xl border border-line bg-white p-6 shadow-card sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted">
            Three connected pillars
          </p>
          <WindMark className="h-5 w-7 text-blue-ink" />
        </div>
        <ol className="mt-6">
          {pillars.map((pillar, index) => (
            <li
              key={pillar.title}
              className="relative flex gap-4 pb-6 last:pb-0"
            >
              {index < pillars.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-[1.125rem] top-9 h-[calc(100%-2rem)] w-px bg-line"
                />
              ) : null}
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white font-display text-[0.62rem] font-bold tracking-[0.08em] text-blue-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="pt-0.5">
                <p className="font-display text-sm font-bold text-navy">
                  {pillar.title}
                </p>
                <p className="mt-1 text-[0.8rem] leading-5 text-muted">
                  {pillar.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-2 rounded-md bg-mist p-4">
          <p className="text-xs leading-5 text-muted">
            Built to connect operational delivery, applied AI and capability
            building.
          </p>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-3 hidden rounded-lg border border-line bg-white px-4 py-3 shadow-card sm:block">
        <p className="font-display text-[0.6rem] font-bold uppercase tracking-[0.18em] text-navy">
          One partner
        </p>
        <p className="mt-1 text-[0.68rem] text-muted">
          Services · Products · Learning
        </p>
      </div>
    </div>
  );
}

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}#organization`,
        name: siteConfig.legalName,
        alternateName: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}#organization` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-line bg-white">
        <div
          aria-hidden="true"
          className="wind-grid pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-60 lg:block"
        />
        <Container className="relative grid gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-24 xl:py-28">
          <div>
            <Eyebrow>Business services · Technology · Learning</Eyebrow>
            <h1 className="mt-6 font-display text-[2.9rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-navy sm:text-6xl xl:text-[4.6rem]">
              Technology.
              <br />
              People.
              <br />
              <span className="text-blue-ink">Possibilities.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Vayu Technologies brings together business services, applied AI
              products and practical learning, helping organisations work
              smarter and people grow further.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/services" size="lg">
                Explore services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Talk to us
              </ButtonLink>
            </div>
            <p className="mt-10 max-w-md border-t border-line pt-6 text-sm leading-6 text-muted">
              One partner across operations, applied AI and capability building.
            </p>
          </div>
          <div className="relative">
            <CapabilityPanel />
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title="Three pillars. One point of view."
          />
          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            Business services, technology products and learning are not
            separate ideas at Vayu. The same care for process shows up in a
            ledger, an AI workflow and a classroom. We build each with the
            others in mind.
          </p>
        </div>
        <div className="mt-12">
          <PillarGrid />
        </div>
      </Section>

      <Section tone="navy" className="relative overflow-hidden">
        <WindLines className="pointer-events-none absolute -right-20 top-10 w-[30rem] text-white opacity-10" />
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            tone="light"
            eyebrow="Technology products"
            title="Platforms for work that matters."
            description="Proprietary AI products for financial services, voice conversations and learning."
          />
          <ButtonLink
            href="/products"
            variant="ghostLight"
            className="shrink-0 self-start sm:self-auto"
          >
            All products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} tone="dark" />
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Learning"
              title="Capability is built, not announced."
              description="Practical programs for people who want to make things, and for teams that need to make them together."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/services/technology-training">
                Explore training
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="/services/corporate-workshops"
                variant="secondary"
              >
                Corporate workshops
              </ButtonLink>
            </div>
          </div>
          <div className="grid content-start gap-3 sm:grid-cols-2">
            {learningTopics.map((topic, index) => (
              <div
                key={topic}
                className="flex items-center gap-3 rounded-md border border-line bg-white px-4 py-3.5"
              >
                <span className="font-display text-[0.6rem] font-bold tracking-[0.14em] text-blue-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium text-ink">{topic}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 rounded-lg border border-line bg-white p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-start gap-4">
            <WindMark className="mt-1 h-5 w-7 shrink-0 text-green" />
            <p className="text-sm leading-6 text-muted">
              <strong className="font-semibold text-navy">
                Vayu Learning
              </strong>{" "}
              brings the learning work into a structured environment, so
              progress can continue between sessions.
            </p>
          </div>
          <Link
            href="/products/vayu-learning"
            className="mt-4 inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-ink hover:underline sm:mt-0"
          >
            Explore Vayu Learning
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="How we work"
          title="Start specific. Stay honest. Improve each cycle."
          description="The same operating habits apply across a finance engagement, a product rollout and a workshop."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {workingPrinciples.map((step, index) => (
            <div key={step.title} className="relative border-t border-line pt-6">
              <span
                className="absolute -top-px left-0 h-px w-10 bg-blue"
                aria-hidden="true"
              />
              <span className="font-display text-xs font-bold tracking-[0.18em] text-blue-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
