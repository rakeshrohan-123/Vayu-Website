import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";
import { footerNavigation } from "@/config/navigation";
import { hasContactChannel, siteConfig } from "@/config/site";

// Evaluated once at build time. Avoids reading the clock during render,
// which Cache Components correctly treats as unstable.
const currentYear = new Date().getFullYear();

export function Footer() {
  const year = currentYear;
  const showContact = hasContactChannel();

  return (
    <footer className="bg-navy text-white">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1.85fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-6 max-w-xs text-sm leading-6 text-white/60">
              Technology, operations and learning, brought together for
              organisations and the people who build them.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-blue-200"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {showContact ? (
              <address className="mt-6 space-y-1.5 text-sm not-italic leading-6 text-white/55">
                {siteConfig.contact.email ? (
                  <p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="hover:text-white"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </p>
                ) : null}
                {siteConfig.contact.phone ? (
                  <p>
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                      className="hover:text-white"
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
          </div>

          <nav aria-label="Footer navigation">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {footerNavigation.map((column) => (
                <div key={column.title}>
                  <p className="font-display text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/55">
                    {column.title}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm text-white/75 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
