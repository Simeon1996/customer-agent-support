import { Avatar } from "@/components/ui/Avatar";
import { Time } from "@/components/ui/Time";
import { HazelMark } from "@/components/HazelLogo";
import { getPerson } from "@/lib/data/people";
import { cn } from "@/lib/utils";
import type { ThreadMessage } from "@/lib/data/types";

function MessageBubble({
  message,
  customerId,
}: {
  message: ThreadMessage;
  customerId: string;
}) {
  const isCustomer = message.from === "customer";

  const name = isCustomer
    ? getPerson(customerId).name
    : message.from === "hazel"
      ? "Hazel"
      : "Renee Castillo";

  return (
    <div className={cn("flex gap-2.5", isCustomer ? "justify-start" : "flex-row-reverse")}>
      <span className="mt-0.5 shrink-0">
        {message.from === "customer" ? (
          <Avatar personId={customerId} size={28} />
        ) : message.from === "hazel" ? (
          <HazelMark size={28} />
        ) : (
          <Avatar personId="t_renee" size={28} />
        )}
      </span>

      <div className={cn("max-w-[80%]", isCustomer ? "items-start" : "items-end")}>
        <div
          className={cn(
            "flex items-baseline gap-2",
            isCustomer ? "justify-start" : "flex-row-reverse",
          )}
        >
          <span className="text-[12px] font-semibold text-ink">{name}</span>
          <span className="font-mono text-[10px] text-faint">
            <Time iso={message.timestamp} kind="clock" />
          </span>
        </div>
        <div
          className={cn(
            "mt-1 rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed shadow-soft",
            isCustomer
              ? "rounded-tl-md border border-border bg-surface text-ink-soft"
              : message.from === "hazel"
                ? "rounded-tr-md bg-accent-soft text-ink"
                : "rounded-tr-md border border-border bg-subtle text-ink-soft",
          )}
        >
          {message.text}
        </div>
      </div>
    </div>
  );
}

export function ConversationThread({
  messages,
  customerId,
}: {
  messages: ThreadMessage[];
  customerId: string;
}) {
  return (
    <div className="space-y-4">
      {messages.map((m, i) => (
        <MessageBubble key={i} message={m} customerId={customerId} />
      ))}
    </div>
  );
}
