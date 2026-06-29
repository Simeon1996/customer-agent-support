"use client";

import { useAppStore } from "@/lib/store";
import { MetricStat } from "./MetricStat";
import { ResolutionFeed } from "./ResolutionFeed";

export function InsightsView() {
  const activity = useAppStore((s) => s.activity);

  const total = activity.length || 1;
  const hazelResolved = activity.filter(
    (a) => a.resolvedBy === "hazel" && a.outcome === "resolved",
  ).length;
  const escalated = activity.filter((a) => a.outcome === "escalated").length;

  const deflection = Math.round((hazelResolved / total) * 100);
  const escalationRate = Math.round((escalated / total) * 100);

  return (
    <div className="scrollbar-thin h-full overflow-y-auto">
      <div className="mx-auto max-w-4xl px-8 py-10">
        <header className="mb-8">
          <h1 className="font-serif text-[26px] font-semibold tracking-[-0.01em] text-ink">
            Insights
          </h1>
          <p className="mt-1.5 text-[14px] text-muted">
            How Hazel is doing on the Marigold support desk today.
          </p>
        </header>

        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <MetricStat
            label="Resolved by Hazel"
            value={hazelResolved}
            hint="conversations closed autonomously"
            accent
          />
          <MetricStat
            label="Deflection rate"
            value={`${deflection}%`}
            hint="handled without a human"
          />
          <MetricStat label="Avg. handle time" value="1m 52s" hint="from open to resolved" />
          <MetricStat
            label="Escalation rate"
            value={`${escalationRate}%`}
            hint="routed to a teammate"
          />
        </div>

        <ResolutionFeed />
      </div>
    </div>
  );
}
