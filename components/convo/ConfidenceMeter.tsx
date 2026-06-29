import { cn } from "@/lib/utils";

/** A compact confidence bar. Green when high, amber mid, clay when low. */
export function ConfidenceMeter({ confidence }: { confidence: number }) {
  const pct = Math.round(confidence * 100);
  const level = confidence >= 0.8 ? "high" : confidence >= 0.6 ? "medium" : "low";

  const tone = {
    high: { bar: "bg-resolved", text: "text-resolved", label: "High confidence" },
    medium: { bar: "bg-attention", text: "text-attention", label: "Medium confidence" },
    low: { bar: "bg-escalated", text: "text-escalated", label: "Low confidence" },
  }[level];

  return (
    <div className="flex items-center gap-2.5">
      <span className={cn("font-mono text-[11px] font-semibold", tone.text)}>{pct}%</span>
      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-subtle">
        <div className={cn("h-full rounded-full transition-all", tone.bar)} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-[11.5px] text-muted">{tone.label}</span>
    </div>
  );
}
