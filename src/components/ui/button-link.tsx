import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "light"
  | "ghostLight"
  | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-blue-ink text-white hover:bg-[#185389]",
  secondary:
    "border border-line bg-white text-navy hover:border-navy/25 hover:bg-mist",
  light: "bg-white text-navy hover:bg-mist",
  ghostLight: "border border-white/25 text-white hover:bg-white/10",
  ghost: "text-navy hover:text-blue-ink",
};

const sizes = {
  md: "px-5 py-3",
  lg: "px-6 py-3.5 text-[0.95rem]",
} as const;

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: keyof typeof sizes;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: keyof typeof sizes;
};

export function ButtonLink({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonStyles({ variant, size, className })} {...props}>
      {children}
    </Link>
  );
}
