import type { ReactNode } from "react";

export function MetricStat({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: ReactNode;
  hint: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">{label}</p>
      <p
        className={`mt-2 font-serif text-[30px] font-semibold leading-none tracking-[-0.01em] ${
          accent ? "text-accent" : "text-ink"
        }`}
      >
        {value}
      </p>
      <p className="mt-2 text-[12px] text-muted">{hint}</p>
    </div>
  );
}
