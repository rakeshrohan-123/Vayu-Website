import { cn } from "@/lib/utils";

/** Decorative wind lines: a restrained brand motif inspired by "Vayu". */
export function WindLines({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 42c34 0 34-18 68-18s34 18 68 18 34-18 68-18"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity=".5"
      />
      <path
        d="M8 84c42 0 42-22 84-22s42 22 84 22 42-22 84-22"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity=".32"
      />
      <path
        d="M8 126c26 0 26-14 52-14s26 14 52 14 26-14 52-14 26 14 52 14"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity=".2"
      />
      <circle cx="204" cy="42" r="3" fill="currentColor" opacity=".6" />
      <circle cx="88" cy="84" r="3" fill="currentColor" opacity=".35" />
      <circle cx="164" cy="126" r="3" fill="currentColor" opacity=".25" />
    </svg>
  );
}

/** Compact wind mark used as a small brand accent. */
export function WindMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="none"
      className={cn("h-5 w-7", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M1 5h17a4 4 0 1 0-4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M1 11h22a4 4 0 1 1-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".6"
      />
      <path
        d="M1 17h11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".35"
      />
    </svg>
  );
}
