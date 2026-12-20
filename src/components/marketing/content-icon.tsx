import {
  BookOpen,
  Code,
  Compass,
  GraduationCap,
  Headset,
  Mic,
  Network,
  Users,
} from "lucide-react";
import type { ProductIcon, ServiceIcon } from "@/content/types";
import { cn } from "@/lib/utils";

const icons = {
  ledger: BookOpen,
  headset: Headset,
  code: Code,
  workshop: Users,
  compass: Compass,
  network: Network,
  voice: Mic,
  learning: GraduationCap,
} as const;

export function ContentIcon({
  name,
  className,
}: {
  name: ServiceIcon | ProductIcon;
  className?: string;
}) {
  const Icon = icons[name];
  return (
    <Icon className={cn("h-5 w-5", className)} aria-hidden="true" strokeWidth={1.75} />
  );
}
