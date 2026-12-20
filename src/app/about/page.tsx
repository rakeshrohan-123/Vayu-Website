import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { WindMark } from "@/components/brand/wind-lines";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About us",
  description:
    "Vayu Technologies Private Limited works across business services, technology products and learning, for organisations and individuals.",
  path: "/about",
});

const values = [
  {
    title: "Clarity before complexity",
    description:
      "Most problems get worse when they are made clever. We try to name the real problem, agree on scope and keep the solution as simple as the work allows.",
  },
  {
    title: "People in the loop",
    description:
      "Whether it is a ledger, a customer call or an AI agent, judgement matters. We design with human review rather than around it.",
  },
  {
    title: "Practical over performative",
    description:
      "We care about work that holds up after the presentation: books that reconcile, calls that help, software that runs, learners who can build.",
  },
  {
    title: "Care in the details",
    description:
      "Accuracy, confidentiality and follow-through are not extras. They are the difference between support that helps and support that creates more work.",
  },
];

const divisions = [
  {
    title: "Business Services",
    description:
      "Bookkeeping and accounting support, telecalling, BPO and back-office operations for organisations that need dependable capacity.",
    href: "/services",
  },
  {
    title: "Technology Products",
    description:
      "Vayu BFSI Agent Platform, Vayu Voice.ai and Vayu Learning: applied AI products for financial services, voice and learning.",
    href: "/products",
  },
  {
    title: "Learning",
    description:
      "Technology training, corporate workshops and career mentorship for people and teams building capability.",
    href: "/services/technology-training",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Vayu"
        title="A technology and services company built around three connected capabilities."
        description="Vayu Technologies Private Limited works across business services, technology products and learning. Different offerings, one standard: do the work carefully and leave things clearer than we found them."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
        actions={
          <>
            <ButtonLink href="/contact">Start a conversation</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore services
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-lg border border-line bg-mist p-6">
            <WindMark className="h-6 w-9 text-blue-ink" />
            <p className="mt-6 font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] text-navy">
              Technology. People. Possibilities.
            </p>
            <p className="mt-4 border-t border-line pt-4 text-sm leading-6 text-muted">
              The three words are a sequence, not a slogan: the technology
              matters because of the people it serves, and the possibilities
              come from both.
            </p>
          </div>
        }
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Who we are"
            title="One company, three kinds of work."
          />
          <div className="prose-vayu max-w-2xl">
            <p>
              Vayu Technologies is a private limited company operating at the
              intersection of business operations, applied AI and learning. We
              support organisations with the work that keeps them running, build
              technology products for specific industries, and help people
              develop the capability to use and shape that technology.
            </p>
            <p>
              The combination is intentional. Service work keeps us close to
              real processes. Product work forces us to make those processes
              precise. Learning keeps us accountable for explaining what we
              know. Each part makes the others better.
            </p>
            <p>
              We work with corporate clients and with students and
              professionals. The settings differ; the approach does not:
              understand the goal, agree the scope, do the work with care and
              review it honestly.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="What guides us"
          title="Principles that survive the deadline."
        />
        <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {values.map((value, index) => (
            <div key={value.title} className="border-t border-line pt-5">
              <span className="font-display text-[0.68rem] font-bold tracking-[0.18em] text-blue-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-navy">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Our structure"
            title="Three capabilities, connected."
            description="The website follows the same structure as the business."
          />
          <div className="divide-y divide-line border-y border-line">
            {divisions.map((division, index) => (
              <div
                key={division.title}
                className="flex flex-col gap-4 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
              >
                <div className="flex gap-4">
                  <span className="pt-0.5 font-display text-[0.68rem] font-bold tracking-[0.18em] text-blue-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy">
                      {division.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-muted">
                      {division.description}
                    </p>
                  </div>
                </div>
                <Link
                  href={division.href}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-ink hover:underline"
                >
                  Explore
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="Who we serve"
          title="Organisations and individuals."
          description="Two audiences, two kinds of ambition, one standard of work."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-white p-7">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-blue-ink">
              For organisations
            </p>
            <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-navy">
              Support, systems and skills for your team.
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ink/80">
              {[
                "Operational support across finance and customer processes",
                "Applied AI platforms for BFSI, voice and learning",
                "Private training and workshops built around your goals",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-green"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-ink hover:underline"
            >
              Talk about your requirements
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-lg border border-line bg-white p-7">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-blue-ink">
              For individuals
            </p>
            <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-navy">
              Learn the work, not just the vocabulary.
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ink/80">
              {[
                "Technology training across software, data, AI and cloud",
                "Structured mentorship for career decisions",
                "Vayu Learning for practice between sessions",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-green"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/services/technology-training"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-ink hover:underline"
            >
              Explore learning
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Work with a team that connects the dots."
        description={`${siteConfig.name} works across services, products and learning. Tell us where you are and what you want to change.`}
      />
    </>
  );
}
