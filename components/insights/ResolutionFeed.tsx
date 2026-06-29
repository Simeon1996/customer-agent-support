"use client";

import { useAppStore } from "@/lib/store";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { SourceIcon } from "@/components/SourceIcon";
import { HazelMark } from "@/components/HazelLogo";
import { Time } from "@/components/ui/Time";
import { getPerson } from "@/lib/data/people";

export function ResolutionFeed() {
  const activity = useAppStore((s) => s.activity);

  return (
    <div>
      <h2 className="mb-3 font-serif text-[18px] font-semibold text-ink">Recent resolutions</h2>
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
        <ul className="divide-y divide-border">
          {activity.map((item) => {
            const customer = getPerson(item.customerId);
            return (
              <li key={item.id} className="flex items-center gap-3 px-4 py-3">
                <Avatar personId={item.customerId} size={30} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-ink">{item.subject}</p>
                  <p className="text-[11.5px] text-muted">
                    {customer.name} · <Time iso={item.timestamp} />
                  </p>
                </div>

                <div className="hidden items-center gap-1 sm:flex">
                  {item.sourceTypes.slice(0, 4).map((t) => (
                    <SourceIcon key={t} type={t} size={16} />
                  ))}
                </div>

                <span className="flex w-24 shrink-0 items-center justify-end gap-1.5">
                  {item.resolvedBy === "hazel" ? (
                    <HazelMark size={16} />
                  ) : (
                    <Avatar personId="t_renee" size={16} />
                  )}
                  {item.outcome === "escalated" ? (
                    <Badge variant="escalated">Human</Badge>
                  ) : (
                    <Badge variant="resolved">Hazel</Badge>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
