import Link from "next/link";
import { ArrowUpRight, Building2, Cpu, GraduationCap } from "lucide-react";

const pillars = [
  {
    number: "01",
    title: "Business Services",
    href: "/services",
    icon: Building2,
    description:
      "Operational support that keeps the day-to-day moving, from the books to the customer conversation.",
    items: [
      "Bookkeeping & accounting support",
      "Telecalling & BPO",
      "Back-office support",
    ],
  },
  {
    number: "02",
    title: "Technology Products",
    href: "/products",
    icon: Cpu,
    description:
      "Applied AI platforms for financial services, voice conversations and learning.",
    items: [
      "Vayu BFSI Agent Platform",
      "Vayu Voice.ai",
      "Vayu Learning",
    ],
  },
  {
    number: "03",
    title: "Learning",
    href: "/services/technology-training",
    icon: GraduationCap,
    description:
      "Practical programs for people and teams building capability in modern technology.",
    items: [
      "Technology training",
      "Corporate workshops",
      "Career mentorship",
    ],
  },
];

export function PillarGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {pillars.map((pillar) => {
        const Icon = pillar.icon;
        return (
          <Link
            key={pillar.title}
            href={pillar.href}
            className="group flex h-full flex-col rounded-lg border border-line bg-white p-6 transition-colors hover:border-blue/40 sm:p-7"
          >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-blue-soft text-blue-ink transition-colors group-hover:bg-blue group-hover:text-white">
                  <Icon
                    className="h-5 w-5"
                    aria-hidden="true"
                    strokeWidth={1.75}
                  />
                </span>
                <span className="font-display text-xs font-bold tracking-[0.16em] text-muted">
                  {pillar.number}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.02em] text-navy">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {pillar.description}
              </p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[0.8rem] text-ink/80"
                  >
                    <span
                      className="h-1 w-1 rounded-full bg-green"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-ink">
              Explore
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
