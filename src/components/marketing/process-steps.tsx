import type { Step } from "@/content/types";
import { cn } from "@/lib/utils";

export function ProcessSteps({
  steps,
  columns = 4,
}: {
  steps: Step[];
  columns?: 3 | 4;
}) {
  return (
    <ol
      className={cn(
        "grid gap-x-8 gap-y-10 sm:grid-cols-2",
        columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
      )}
    >
      {steps.map((step, index) => (
        <li key={step.title} className="relative border-t border-line pt-6">
          <span
            className="absolute -top-px left-0 h-px w-10 bg-blue"
            aria-hidden="true"
          />
          <span className="font-display text-xs font-bold tracking-[0.18em] text-blue-ink">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 font-display text-base font-bold text-navy">
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
