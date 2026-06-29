"use client";

import { useEffect } from "react";
import { Inbox as InboxIcon } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { InboxFilters } from "./InboxFilters";
import { ConversationListItem } from "./ConversationListItem";
import { ConversationView } from "@/components/convo/ConversationView";

export function InboxView() {
  const conversations = useAppStore((s) => s.conversations);
  const filter = useAppStore((s) => s.filter);
  const selectedId = useAppStore((s) => s.selectedId);
  const select = useAppStore((s) => s.select);

  const visible = conversations.filter((c) => {
    if (filter === "needs-human") return c.status === "escalated";
    if (filter === "resolved") return c.status === "resolved";
    return true;
  });

  // Default-select the first open conversation so the desk never opens empty.
  useEffect(() => {
    if (selectedId) return;
    const firstOpen = conversations.find((c) => c.status === "open") ?? conversations[0];
    if (firstOpen) select(firstOpen.id);
  }, [selectedId, conversations, select]);

  return (
    <div className="flex min-h-0 flex-1">
      {/* Conversation list */}
      <div className="flex w-[340px] shrink-0 flex-col border-r border-border bg-surface">
        <div className="flex items-center justify-between px-4 pb-1 pt-4">
          <h2 className="font-serif text-[18px] font-semibold text-ink">Inbox</h2>
          <span className="font-mono text-[11px] text-faint">
            {conversations.filter((c) => c.status === "open").length} open
          </span>
        </div>
        <InboxFilters />
        <div className="scrollbar-thin flex-1 divide-y divide-border overflow-y-auto">
          {visible.length === 0 ? (
            <p className="px-4 py-10 text-center text-[12.5px] text-muted">
              Nothing here yet.
            </p>
          ) : (
            visible.map((c) => (
              <ConversationListItem
                key={c.id}
                id={c.id}
                customerId={c.customerId}
                subject={c.subject}
                channel={c.channel}
                status={c.status}
                createdAt={c.createdAt}
                preview={c.messages[c.messages.length - 1]?.text ?? ""}
                selected={c.id === selectedId}
                onSelect={select}
              />
            ))
          )}
        </div>
      </div>

      {/* Selected conversation */}
      {selectedId ? (
        <ConversationView key={selectedId} id={selectedId} />
      ) : (
        <div className="flex flex-1 items-center justify-center text-center">
          <div className="max-w-xs">
            <InboxIcon size={28} className="mx-auto text-faint" />
            <p className="mt-3 text-[14px] font-medium text-ink">Pick a conversation</p>
            <p className="mt-1 text-[12.5px] text-muted">
              Select a customer on the left to watch Hazel draft a reply.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
