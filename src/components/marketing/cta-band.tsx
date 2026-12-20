import { ArrowRight } from "lucide-react";
import { WindLines } from "@/components/brand/wind-lines";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

type CtaBandProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaBand({
  title = "Tell us what you are building.",
  description = "Whether you need operational support, an AI platform or a learning path for your team, the conversation starts the same way: with your goal.",
  primaryLabel = "Start an enquiry",
  primaryHref = "/contact",
  secondaryLabel = "Explore services",
  secondaryHref = "/services",
}: CtaBandProps) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-xl bg-navy px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <WindLines className="pointer-events-none absolute -right-24 top-1/2 w-[34rem] -translate-y-1/2 text-white opacity-20" />
          <div className="relative grid gap-9 lg:grid-cols-[1.6fr_1fr] lg:items-end">
            <div>
              <Eyebrow tone="light">Let&apos;s talk</Eyebrow>
              <h2 className="mt-5 max-w-2xl font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={primaryHref} variant="light">
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={secondaryHref} variant="ghostLight">
                {secondaryLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
