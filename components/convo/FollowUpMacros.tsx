"use client";

import { CornerDownRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

/**
 * Suggested next customer messages. Clicking one drops it into the thread as the
 * customer and Hazel drafts a fresh reply — the demo's "keep the conversation
 * going" affordance.
 */
export function FollowUpMacros({
  conversationId,
  items,
}: {
  conversationId: string;
  items: string[];
}) {
  const sendCustomerMessage = useAppStore((s) => s.sendCustomerMessage);

  if (items.length === 0) return null;

  return (
    <div>
      <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">
        The customer might say next
      </p>
      <div className="flex flex-col gap-1.5">
        {items.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendCustomerMessage(conversationId, q)}
            className="group flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left text-[13px] text-ink-soft shadow-soft transition-all hover:border-border-strong hover:text-ink"
          >
            <CornerDownRight
              size={14}
              className="shrink-0 text-faint transition-colors group-hover:text-accent"
            />
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
