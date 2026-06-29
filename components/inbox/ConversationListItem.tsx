"use client";

import { Mail, MessageCircle, ShoppingBag, Phone } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Time } from "@/components/ui/Time";
import { getPerson } from "@/lib/data/people";
import { cn } from "@/lib/utils";
import type { Channel, ConversationStatus } from "@/lib/data/types";

const CHANNEL_ICON: Record<Channel, typeof Mail> = {
  email: Mail,
  chat: MessageCircle,
  shopify: ShoppingBag,
  whatsapp: Phone,
};

const STATUS_DOT: Record<ConversationStatus, string> = {
  open: "bg-accent shadow-[0_0_0_3px_rgba(226,114,91,0.16)]",
  resolved: "bg-resolved",
  escalated: "bg-escalated",
};

export function ConversationListItem({
  id,
  customerId,
  subject,
  channel,
  status,
  createdAt,
  preview,
  selected,
  onSelect,
}: {
  id: string;
  customerId: string;
  subject: string;
  channel: Channel;
  status: ConversationStatus;
  createdAt: string;
  preview: string;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const customer = getPerson(customerId);
  const ChannelIcon = CHANNEL_ICON[channel];

  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={cn(
        "flex w-full gap-3 border-l-2 px-4 py-3 text-left transition-colors",
        selected
          ? "border-accent bg-accent-soft/50"
          : "border-transparent hover:bg-subtle/60",
      )}
    >
      <span className="relative mt-0.5 shrink-0">
        <Avatar personId={customerId} size={34} />
        <span
          className={cn(
            "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-surface",
            STATUS_DOT[status],
          )}
        />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="truncate text-[13px] font-semibold text-ink">{customer.name}</span>
          <ChannelIcon size={12} className="shrink-0 text-faint" />
          <span className="ml-auto shrink-0 font-mono text-[10px] text-faint">
            <Time iso={createdAt} strip />
          </span>
        </span>
        <span className="mt-0.5 block truncate text-[12.5px] font-medium text-ink-soft">
          {subject}
        </span>
        <span className="mt-0.5 block truncate text-[11.5px] text-muted">{preview}</span>
      </span>
    </button>
  );
}
