import type { ProductIcon } from "@/content/types";
import { cn } from "@/lib/utils";

type MotifProps = {
  className?: string;
};

export function AgentNetworkMotif({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 320 160"
      fill="none"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="1" opacity=".16">
        <path d="M0 40h320M0 80h320M0 120h320" />
        <path d="M40 0v160M120 0v160M200 0v160M280 0v160" />
      </g>
      <g stroke="currentColor" strokeWidth="1.2" opacity=".5">
        <path d="M160 80 80 38M160 80l80-42M160 80l-80 42M160 80l80 42" />
      </g>
      <circle cx="160" cy="80" r="26" fill="#142B49" />
      <circle cx="160" cy="80" r="34" stroke="#2878D0" strokeWidth="1" opacity=".35" />
      <path
        d="M151 80c0-5 4-9 9-9s9 4 9 9-4 9-9 9-9-4-9-9Z"
        stroke="#FFFFFF"
        strokeWidth="1.4"
      />
      <circle cx="160" cy="80" r="2.5" fill="#20A68A" />
      <g>
        <circle cx="80" cy="38" r="10" fill="none" stroke="#2878D0" strokeWidth="1.4" />
        <circle cx="80" cy="38" r="3" fill="#2878D0" />
        <circle cx="240" cy="38" r="10" fill="none" stroke="#2878D0" strokeWidth="1.4" />
        <circle cx="240" cy="38" r="3" fill="#2878D0" />
        <circle cx="80" cy="122" r="10" fill="none" stroke="#20A68A" strokeWidth="1.4" />
        <circle cx="80" cy="122" r="3" fill="#20A68A" />
        <circle cx="240" cy="122" r="10" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".5" />
        <circle cx="240" cy="122" r="3" fill="currentColor" opacity=".5" />
      </g>
      <g fill="currentColor" opacity=".4">
        <circle cx="120" cy="59" r="2" />
        <circle cx="200" cy="59" r="2" />
        <circle cx="120" cy="101" r="2" />
        <circle cx="200" cy="101" r="2" />
      </g>
    </svg>
  );
}

export function VoiceMotif({ className }: MotifProps) {
  const heights = [10, 18, 28, 16, 36, 52, 30, 64, 44, 74, 38, 58, 26, 44, 16, 30, 12];
  return (
    <svg
      viewBox="0 0 320 160"
      fill="none"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="160" cy="80" r="58" stroke="currentColor" strokeWidth="1" opacity=".12" />
      <circle cx="160" cy="80" r="42" stroke="currentColor" strokeWidth="1" opacity=".18" />
      <g fill="#2878D0">
        {heights.map((height, index) => {
          const x = 160 - (heights.length * 9) / 2 + index * 9;
          const isAccent = index === 8 || index === 11;
          return (
            <rect
              key={index}
              x={x}
              y={80 - height / 2}
              width="3.5"
              height={height}
              rx="1.75"
              fill={isAccent ? "#20A68A" : "#2878D0"}
              opacity={isAccent ? 1 : 0.35 + (height / 74) * 0.65}
            />
          );
        })}
      </g>
      <path d="M228 80h26" stroke="#20A68A" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="260" cy="80" r="3" fill="#20A68A" />
      <path d="M66 80H92" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity=".3" />
      <circle cx="60" cy="80" r="2" fill="currentColor" opacity=".3" />
    </svg>
  );
}

export function LearningMotif({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 320 160"
      fill="none"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="1" opacity=".14">
        <path d="M0 40h320M0 80h320M0 120h320" />
      </g>
      <path
        d="M40 124h44l34-34h44l34-34h44l36-36"
        stroke="#2878D0"
        strokeWidth="1.5"
        strokeDasharray="4 5"
        opacity=".55"
      />
      <path d="M40 124h44l34-34h44" stroke="#2878D0" strokeWidth="2.5" />
      <path d="M162 90h44l34-34" stroke="#20A68A" strokeWidth="2.5" />
      {[
        { x: 40, y: 124, filled: true },
        { x: 84, y: 124, filled: true },
        { x: 118, y: 90, filled: true },
        { x: 162, y: 90, filled: false },
        { x: 206, y: 56, filled: false },
        { x: 240, y: 56, filled: false },
      ].map((node, index) => (
        <g key={index}>
          <circle
            cx={node.x}
            cy={node.y}
            r="9"
            fill="#FFFFFF"
            stroke={index > 3 ? "#20A68A" : "#2878D0"}
            strokeWidth="1.5"
          />
          <circle
            cx={node.x}
            cy={node.y}
            r="3"
            fill={index > 3 ? "#20A68A" : "#2878D0"}
            opacity={node.filled ? 1 : 0.5}
          />
        </g>
      ))}
      <g transform="translate(272 34)">
        <path d="M0 20V4l14 8-14 8Z" fill="#20A68A" />
      </g>
    </svg>
  );
}

export function ProductMotif({
  kind,
  className,
}: {
  kind: ProductIcon;
  className?: string;
}) {
  if (kind === "network") return <AgentNetworkMotif className={className} />;
  if (kind === "voice") return <VoiceMotif className={className} />;
  return <LearningMotif className={className} />;
}
