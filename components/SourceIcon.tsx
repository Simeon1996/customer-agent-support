import { cn } from "@/lib/utils";
import { SOURCE_BRAND } from "@/lib/data/sources";
import type { SourceType } from "@/lib/data/types";

// Each source renders as an app-style rounded tile in its brand color, with a
// simple white glyph. Color is how the UI signals provenance, so these tiles are
// the only place source colors appear.

interface Props {
  type: SourceType;
  size?: number;
  className?: string;
}

function Glyph({ type }: { type: SourceType }) {
  const stroke = {
    fill: "none" as const,
    stroke: "#fff",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "helpcenter":
      // life-buoy / help ring
      return (
        <svg viewBox="0 0 24 24" width="62%" height="62%" aria-hidden>
          <g {...stroke}>
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="3.2" />
            <line x1="6.3" y1="6.3" x2="9.7" y2="9.7" />
            <line x1="14.3" y1="14.3" x2="17.7" y2="17.7" />
            <line x1="17.7" y1="6.3" x2="14.3" y2="9.7" />
            <line x1="9.7" y1="14.3" x2="6.3" y2="17.7" />
          </g>
        </svg>
      );
    case "shopify":
      // shopping bag
      return (
        <svg viewBox="0 0 24 24" width="60%" height="60%" aria-hidden>
          <g {...stroke}>
            <path d="M6 8h12l-1 11H7z" />
            <path d="M9 8a3 3 0 0 1 6 0" />
          </g>
        </svg>
      );
    case "stripe":
      // credit card
      return (
        <svg viewBox="0 0 24 24" width="62%" height="62%" aria-hidden>
          <g {...stroke}>
            <rect x="4" y="6.5" width="16" height="11" rx="2" />
            <line x1="4" y1="10" x2="20" y2="10" />
            <line x1="7" y1="14" x2="11" y2="14" />
          </g>
        </svg>
      );
    case "returns":
      // u-turn / return arrow
      return (
        <svg viewBox="0 0 24 24" width="62%" height="62%" aria-hidden>
          <g {...stroke}>
            <path d="M8 9h7a4 4 0 0 1 0 8h-4" />
            <path d="M11 6 8 9l3 3" />
          </g>
        </svg>
      );
    case "macros":
      // lightning / quick reply
      return (
        <svg viewBox="0 0 24 24" width="58%" height="58%" aria-hidden>
          <path d="M13 3 5 13h5l-1 8 8-10h-5z" {...stroke} />
        </svg>
      );
    case "tickets":
      // ticket / tag
      return (
        <svg viewBox="0 0 24 24" width="62%" height="62%" aria-hidden>
          <g {...stroke}>
            <path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 0 0 4 2 2 0 0 1-2 2H6a2 2 0 0 1-2-2 2 2 0 0 0 0-4 2 2 0 0 0 0-4z" />
            <line x1="12" y1="7" x2="12" y2="17" strokeDasharray="1.5 2.2" />
          </g>
        </svg>
      );
  }
}

export function SourceIcon({ type, size = 22, className }: Props) {
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      style={{
        width: size,
        height: size,
        background: SOURCE_BRAND[type],
        borderRadius: Math.round(size * 0.28),
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22)",
      }}
    >
      <Glyph type={type} />
    </span>
  );
}
