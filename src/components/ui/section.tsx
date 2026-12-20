import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  tone?: "white" | "mist" | "navy";
  className?: string;
  containerClassName?: string;
  id?: string;
};

export function Section({
  children,
  tone = "white",
  className,
  containerClassName,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 lg:py-24",
        tone === "mist" && "bg-mist",
        tone === "navy" && "bg-navy",
        tone === "white" && "bg-white",
        className,
      )}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
