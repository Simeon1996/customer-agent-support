import { cn } from "@/lib/utils";

/** The Hazel mark: a warm chat bubble with a spark, on a terracotta tile. */
export function HazelMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.32),
        background: "linear-gradient(150deg, #ec8a73 0%, #e2725b 55%, #c75b44 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.28)",
      }}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" width="64%" height="64%">
        <path
          d="M5 10.2a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3.6a3 3 0 0 1-3 3h-4.6L7 20.2v-3.4H8"
          fill="none"
          stroke="#fff"
          strokeWidth={1.9}
          strokeLinejoin="round"
          opacity={0.96}
        />
        <path d="M12 9.4l.85 1.75L14.6 12l-1.75.85L12 14.6l-.85-1.75L9.4 12l1.75-.85z" fill="#fff" />
      </svg>
    </span>
  );
}

export function HazelLogo({ size = 30 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <HazelMark size={size} />
      <div className="flex flex-col leading-none">
        <span className="font-serif text-[18px] font-semibold tracking-[-0.01em] text-ink">
          Hazel
        </span>
        <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-faint">
          Marigold Coffee
        </span>
      </div>
    </div>
  );
}
