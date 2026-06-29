"use client";

import { SourceIcon } from "@/components/SourceIcon";
import { Time } from "@/components/ui/Time";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { Source } from "@/lib/data/types";

function compactCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`;
  return String(n);
}

export function ConnectorCard({ source }: { source: Source }) {
  const toggleSource = useAppStore((s) => s.toggleSource);
  const disabled = source.status === "disabled";

  return (
    <div
      className={cn(
        "rounded-2xl border bg-surface p-4 shadow-soft transition-colors",
        disabled ? "border-border opacity-70" : "border-border hover:border-border-strong",
      )}
    >
      <div className="flex items-start gap-3">
        <SourceIcon type={source.type} size={36} />
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold text-ink">{source.name}</p>
          <p className="font-mono text-[11px] text-muted">
            {compactCount(source.docCount)} {source.unit}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={!disabled}
          aria-label={`${disabled ? "Connect" : "Disconnect"} ${source.name}`}
          onClick={() => toggleSource(source.type)}
          className={cn(
            "relative h-6 w-11 shrink-0 rounded-full transition-colors",
            disabled ? "bg-border-strong" : "bg-accent",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-soft transition-transform",
              disabled ? "translate-x-0.5" : "translate-x-[22px]",
            )}
          />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <span className="flex items-center gap-1.5 text-[11.5px] font-medium">
          <span
            className={cn("h-1.5 w-1.5 rounded-full", disabled ? "bg-faint" : "bg-resolved")}
          />
          <span className={disabled ? "text-muted" : "text-resolved"}>
            {disabled ? "Disconnected" : "Connected"}
          </span>
        </span>
        <span className="font-mono text-[10.5px] text-faint">
          {disabled ? "—" : <>synced <Time iso={source.lastSync} /></>}
        </span>
      </div>
    </div>
  );
}
