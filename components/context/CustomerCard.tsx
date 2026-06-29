import { Mail, MessageCircle, ShoppingBag, Phone } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Time } from "@/components/ui/Time";
import { getPerson } from "@/lib/data/people";
import { money } from "@/lib/utils";
import type { Channel, CustomerTier } from "@/lib/data/types";

const CHANNEL_META: Record<Channel, { icon: typeof Mail; label: string }> = {
  email: { icon: Mail, label: "Email" },
  chat: { icon: MessageCircle, label: "Live chat" },
  shopify: { icon: ShoppingBag, label: "Shopify" },
  whatsapp: { icon: Phone, label: "WhatsApp" },
};

const TIER_VARIANT: Record<CustomerTier, "neutral" | "accent" | "resolved"> = {
  new: "neutral",
  regular: "resolved",
  vip: "accent",
};

export function CustomerCard({
  customerId,
  channel,
}: {
  customerId: string;
  channel: Channel;
}) {
  const c = getPerson(customerId);
  const ch = CHANNEL_META[channel];
  const ChannelIcon = ch.icon;

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-soft">
      <div className="flex items-center gap-3">
        <Avatar personId={customerId} size={40} />
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold text-ink">{c.name}</p>
          <p className="flex items-center gap-1.5 text-[11.5px] text-muted">
            <ChannelIcon size={12} className="text-faint" /> via {ch.label}
          </p>
        </div>
        {c.tier && (
          <Badge variant={TIER_VARIANT[c.tier]} className="ml-auto uppercase">
            {c.tier}
          </Badge>
        )}
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border">
        <div className="bg-surface px-3 py-2.5">
          <dt className="font-mono text-[10px] uppercase tracking-wide text-faint">Lifetime</dt>
          <dd className="mt-0.5 font-serif text-[16px] font-semibold text-ink">
            {money(c.lifetimeValue ?? 0)}
          </dd>
        </div>
        <div className="bg-surface px-3 py-2.5">
          <dt className="font-mono text-[10px] uppercase tracking-wide text-faint">Customer for</dt>
          <dd className="mt-0.5 text-[13px] font-medium text-ink">
            {c.memberSince ? <Time iso={c.memberSince} strip /> : "—"}
          </dd>
        </div>
      </dl>
    </div>
  );
}
