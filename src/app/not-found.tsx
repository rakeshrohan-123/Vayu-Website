import { WindMark } from "@/components/brand/wind-lines";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="bg-white">
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center lg:py-28">
        <WindMark className="h-8 w-12 text-blue-ink" />
        <p className="mt-8 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted">
          404
        </p>
        <h1 className="mt-3 max-w-xl font-display text-4xl font-extrabold tracking-[-0.035em] text-navy sm:text-5xl">
          This page has drifted.
        </h1>
        <p className="mt-5 max-w-md text-base leading-7 text-muted">
          The link may be old, or the page may have moved. The rest of the site
          is still here.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            Explore services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
