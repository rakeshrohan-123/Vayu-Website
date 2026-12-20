import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "blue",
  className,
}: {
  children: ReactNode;
  tone?: "blue" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.2em]",
        tone === "blue" ? "text-blue-ink" : "text-blue-200",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-6",
          tone === "blue" ? "bg-blue/50" : "bg-white/40",
        )}
      />
      {children}
    </p>
  );
}
