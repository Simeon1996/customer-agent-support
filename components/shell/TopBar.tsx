"use client";

import { Search, ChevronsUpDown, Sparkles } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { useAppStore } from "@/lib/store";
import { CURRENT_USER } from "@/lib/data/people";

export function TopBar() {
  const setCommandOpen = useAppStore((s) => s.setCommandOpen);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-canvas/80 px-5 backdrop-blur-md">
      <button
        type="button"
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium text-ink-soft transition-colors hover:bg-subtle"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded bg-accent text-[10px] font-bold text-white">
          M
        </span>
        Marigold Coffee Co.
        <ChevronsUpDown size={13} className="text-faint" />
      </button>

      <div className="flex flex-1 justify-center">
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="group flex h-9 w-full max-w-md items-center gap-2.5 rounded-xl border border-border bg-surface px-3 text-muted shadow-soft transition-colors hover:border-border-strong"
        >
          <Search size={15} className="text-faint" />
          <span className="text-[13px]">Search conversations, sources, articles…</span>
          <kbd className="ml-auto flex items-center gap-0.5 rounded-md border border-border bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted">
            ⌘K
          </kbd>
        </button>
      </div>

      <span className="hidden items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink-soft shadow-soft sm:inline-flex">
        <Sparkles size={12} className="text-accent" />
        Hazel auto-replies
        <span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-resolved" />
      </span>

      <button
        type="button"
        className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 transition-colors hover:bg-subtle"
      >
        <Avatar personId={CURRENT_USER.id} size={28} />
        <span className="hidden flex-col items-start leading-none sm:flex">
          <span className="text-[12.5px] font-medium text-ink">{CURRENT_USER.name}</span>
          <span className="mt-0.5 text-[10.5px] text-muted">{CURRENT_USER.role}</span>
        </span>
      </button>
    </header>
  );
}
