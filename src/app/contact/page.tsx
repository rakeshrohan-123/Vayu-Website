import { EnquiryForm } from "@/components/forms/enquiry-form";
import { FaqList } from "@/components/marketing/faq-list";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { hasContactChannel, siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Vayu Technologies about business services, AI products, technology training, corporate workshops, mentorship, partnerships or careers.",
  path: "/contact",
});

const nextSteps = [
  {
    title: "You send the enquiry",
    description:
      "Share the problem, the audience and anything that constrains a solution.",
  },
  {
    title: "We review and route it",
    description:
      "The enquiry is read and directed to the part of Vayu that can help.",
  },
  {
    title: "We reply using your details",
    description:
      "Expect a response by email or phone, whichever you have provided.",
  },
];

const contactFaqs = [
  {
    question: "I am a student. Is this form for me?",
    answer:
      "Yes. Choose Technology training, Corporate workshops, Career mentorship or Vayu Learning, depending on what you are looking for.",
  },
  {
    question: "Can I discuss a partnership or a job?",
    answer:
      "Yes. Choose Partnership or Careers so the enquiry reaches the right part of the business.",
  },
  {
    question: "What should I include in the message?",
    answer:
      "The problem or goal, who it affects, what you have tried, and any timing or technical constraints. Links are welcome if they add context.",
  },
];

export default function ContactPage() {
  const showContact = hasContactChannel();

  return (
    <>
      <section className="border-b border-line bg-white">
        <Container className="py-12 lg:py-20">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <div className="mt-8 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <Eyebrow>Contact</Eyebrow>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-navy sm:text-5xl lg:text-[3.4rem]">
                Start with the problem.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-muted">
                Tell us what you are trying to improve. The more context you
                give, the more useful our first reply can be.
              </p>

              <div className="mt-10 border-t border-line pt-6">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  What happens next
                </p>
                <ol className="mt-5 space-y-4">
                  {nextSteps.map((step, index) => (
                    <li key={step.title} className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-white font-display text-[0.62rem] font-bold text-blue-ink">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-navy">
                          {step.title}
                        </p>
                        <p className="mt-0.5 text-sm leading-6 text-muted">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {showContact ? (
                <address className="mt-8 space-y-2 rounded-lg border border-line bg-mist p-5 text-sm not-italic leading-6 text-ink">
                  {siteConfig.contact.email ? (
                    <p>
                      Email:{" "}
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="font-medium text-blue-ink hover:underline"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </p>
                  ) : null}
                  {siteConfig.contact.phone ? (
                    <p>
                      Phone:{" "}
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                        className="font-medium text-blue-ink hover:underline"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </p>
                  ) : null}
                  {siteConfig.contact.address ? (
                    <p>{siteConfig.contact.address}</p>
                  ) : null}
                </address>
              ) : null}

              <div className="mt-8 rounded-lg border border-line bg-mist p-5">
                <p className="text-sm font-semibold text-navy">
                  Urgent matters
                </p>
                <p className="mt-1.5 text-sm leading-6 text-muted">
                  Say so in your message and describe what is time-sensitive.
                  We will prioritise it when it reaches the right person.
                </p>
              </div>
            </div>

            <div>
              <EnquiryForm />
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Before you write"
            title="A few common questions."
          />
          <FaqList faqs={contactFaqs} />
        </div>
      </Section>
    </>
  );
}
