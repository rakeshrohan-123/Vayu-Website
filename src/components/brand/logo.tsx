import { cn } from "@/lib/utils";

type LogoMarkProps = {
  variant?: "dark" | "light";
  className?: string;
};

export function LogoMark({ variant = "dark", className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-9 w-9 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        width="40"
        height="40"
        rx="9"
        fill={variant === "light" ? "rgba(255,255,255,0.08)" : "#142B49"}
      />
      <path
        d="M11 15 20 30 29 15"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 9.5h8"
        stroke="#20A68A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M28 13h6"
        stroke="#2878D0"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
  showWordmark?: boolean;
};

export function Logo({
  variant = "dark",
  className,
  showWordmark = true,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark variant={variant} />
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[1.05rem] font-extrabold tracking-[0.18em]",
              variant === "light" ? "text-white" : "text-navy",
            )}
          >
            VAYU
          </span>
          <span
            className={cn(
              "mt-1 text-[0.5rem] font-semibold uppercase tracking-[0.32em]",
              variant === "light" ? "text-white/55" : "text-muted",
            )}
          >
            Technologies
          </span>
        </span>
      ) : null}
    </span>
  );
}
