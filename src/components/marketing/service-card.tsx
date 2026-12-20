import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ContentIcon } from "@/components/marketing/content-icon";
import type { Service } from "@/content/types";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group flex h-full flex-col rounded-lg border border-line bg-white p-6 transition-colors hover:border-blue/40 sm:p-7",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-soft text-blue-ink transition-colors group-hover:bg-blue group-hover:text-white">
          <ContentIcon name={service.icon} />
        </span>
        <ArrowUpRight
          className="h-4 w-4 text-muted transition-colors group-hover:text-blue-ink"
          aria-hidden="true"
        />
      </div>
      <p className="mt-5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
        {service.category}
      </p>
      <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-[-0.01em] text-navy transition-colors group-hover:text-blue-ink">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-muted">
        {service.summary}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-ink">
        Explore
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
