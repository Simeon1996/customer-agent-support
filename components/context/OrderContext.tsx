import { ExternalLink } from "lucide-react";
import { SourceIcon } from "@/components/SourceIcon";
import { Time } from "@/components/ui/Time";
import { SOURCE_LABEL } from "@/lib/data/sources";
import { getDocument } from "@/lib/data/documents";

/**
 * Compact account context for the conversation: the live order or subscription
 * record Hazel is working from, pulled straight from the corpus.
 */
export function OrderContext({ orderId }: { orderId: string }) {
  const order = getDocument(orderId);
  if (!order) return null;

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-soft">
      <div className="mb-3 flex items-center gap-2">
        <SourceIcon type={order.sourceType} size={18} />
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
          {SOURCE_LABEL[order.sourceType]}
        </span>
        {order.location && (
          <span className="ml-auto font-mono text-[11px] font-semibold text-ink-soft">
            {order.location}
          </span>
        )}
      </div>

      <p className="text-[13.5px] font-semibold leading-snug text-ink">{order.title}</p>

      {order.badge && (
        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-resolved" />
          {order.badge}
        </span>
      )}

      <p className="mt-3 text-[12px] leading-relaxed text-muted">{order.body}</p>

      <a
        href={order.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1 font-mono text-[10.5px] text-accent-ink transition-colors hover:underline"
      >
        Open record <ExternalLink size={11} />
      </a>

      <p className="mt-2 font-mono text-[10px] text-faint">
        Updated <Time iso={order.timestamp} />
      </p>
    </div>
  );
}
