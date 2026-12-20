import { Plus } from "lucide-react";
import type { Faq } from "@/content/types";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-base font-bold text-navy [&::-webkit-details-marker]:hidden">
            {faq.question}
            <Plus
              className="mt-0.5 h-4 w-4 shrink-0 text-blue-ink transition-transform duration-200 group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 max-w-3xl pr-10 text-sm leading-7 text-muted">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
