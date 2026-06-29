"use client";

import { useAppStore, type InboxFilter } from "@/lib/store";
import { cn } from "@/lib/utils";

const TABS: { id: InboxFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "needs-human", label: "Needs human" },
  { id: "resolved", label: "Resolved" },
];

export function InboxFilters() {
  const filter = useAppStore((s) => s.filter);
  const setFilter = useAppStore((s) => s.setFilter);
  const conversations = useAppStore((s) => s.conversations);

  const count = (id: InboxFilter) =>
    id === "all"
      ? conversations.length
      : id === "needs-human"
        ? conversations.filter((c) => c.status === "escalated").length
        : conversations.filter((c) => c.status === "resolved").length;

  return (
    <div className="flex gap-1 px-3 pb-2.5 pt-1">
      {TABS.map((tab) => {
        const active = filter === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-medium transition-colors",
              active ? "bg-ink text-white" : "text-muted hover:bg-subtle hover:text-ink",
            )}
          >
            {tab.label}
            <span
              className={cn(
                "rounded-full px-1.5 py-px font-mono text-[10px] leading-none",
                active ? "bg-white/20 text-white" : "bg-subtle text-faint",
              )}
            >
              {count(tab.id)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
