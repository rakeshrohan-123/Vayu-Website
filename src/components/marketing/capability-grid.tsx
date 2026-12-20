import type { Capability } from "@/content/types";

export function CapabilityGrid({ items }: { items: Capability[] }) {
  return (
    <div className="grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <div key={item.title} className="border-t border-line py-6">
          <span className="font-display text-[0.68rem] font-bold tracking-[0.18em] text-blue-ink">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 font-display text-base font-bold text-navy">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}
