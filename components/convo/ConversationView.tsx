"use client";

import { CheckCircle2, UserRound, Hash } from "lucide-react";
import { useReply } from "@/lib/useReply";
import { useAppStore } from "@/lib/store";
import { getPerson } from "@/lib/data/people";
import { HazelMark } from "@/components/HazelLogo";
import { Badge } from "@/components/ui/Badge";
import { ConversationThread } from "./ConversationThread";
import { ReadingState } from "./ReadingState";
import { DraftReply } from "./DraftReply";
import { ConfidenceMeter } from "./ConfidenceMeter";
import { ActionsTaken } from "./ActionsTaken";
import { DispositionBar } from "./DispositionBar";
import { FollowUpMacros } from "./FollowUpMacros";
import { Composer } from "./Composer";
import { CustomerCard } from "@/components/context/CustomerCard";
import { OrderContext } from "@/components/context/OrderContext";
import { SourcesRail } from "./SourcesRail";

export function ConversationView({ id }: { id: string }) {
  useReply(id);
  const convo = useAppStore((s) => s.conversations.find((c) => c.id === id));

  if (!convo) {
    return (
      <div className="flex flex-1 items-center justify-center p-10 text-center">
        <div className="max-w-sm">
          <h1 className="font-serif text-[20px] font-semibold text-ink">
            This conversation has reset
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            Hazel runs entirely in memory for the demo, so a hard refresh clears the desk. Head back
            to the inbox to pick up a live conversation.
          </p>
        </div>
      </div>
    );
  }

  const customer = getPerson(convo.customerId);
  const { reply } = convo;
  const isOpen = convo.status === "open";
  const reading = reply.status === "idle" || reply.status === "reading";
  const streaming = reply.status === "streaming";
  const done = reply.status === "done";
  const showRail = isOpen || reply.citations.length > 0;

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px]">
      {/* Center: thread + Hazel's draft */}
      <section className="flex min-h-0 min-w-0 flex-col border-r border-border">
        <header className="flex items-center gap-3 border-b border-border bg-canvas/70 px-6 py-3.5 backdrop-blur">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-[15px] font-semibold text-ink">{customer.name}</h1>
              {convo.status === "resolved" && <Badge variant="resolved">Resolved</Badge>}
              {convo.status === "escalated" && <Badge variant="escalated">Escalated</Badge>}
            </div>
            <p className="truncate text-[12.5px] text-muted">{convo.subject}</p>
          </div>
        </header>

        <div className="scrollbar-thin flex-1 overflow-y-auto px-6 py-6">
          <div className="mx-auto max-w-2xl space-y-6">
            <ConversationThread messages={convo.messages} customerId={convo.customerId} />

            {isOpen && (
              <div className="rounded-2xl border border-accent/25 bg-elevated p-4 shadow-card">
                <div className="mb-3 flex items-center gap-2 border-b border-border pb-3">
                  <HazelMark size={22} />
                  <span className="text-[12.5px] font-semibold text-ink">Hazel&rsquo;s draft</span>
                  {reply.category && (
                    <Badge variant="accent" mono>
                      {reply.category}
                    </Badge>
                  )}
                  <span className="ml-auto">
                    {done && reply.confidence !== undefined ? (
                      <ConfidenceMeter confidence={reply.confidence} />
                    ) : (
                      <span className="font-mono text-[11px] text-faint">drafting…</span>
                    )}
                  </span>
                </div>

                {reading ? (
                  <ReadingState sources={reply.reading} />
                ) : (
                  <DraftReply
                    markdown={reply.draft}
                    citations={reply.citations}
                    streaming={streaming}
                  />
                )}

                {done && reply.actions.length > 0 && (
                  <div className="mt-4">
                    <ActionsTaken actions={reply.actions} />
                  </div>
                )}

                {done && reply.disposition && (
                  <div className="mt-4 border-t border-border pt-4">
                    <DispositionBar
                      conversationId={id}
                      disposition={reply.disposition}
                      draft={reply.draft}
                      handoffReason={reply.handoffReason}
                    />
                  </div>
                )}
              </div>
            )}

            {isOpen && done && reply.followups.length > 0 && (
              <FollowUpMacros conversationId={id} items={reply.followups} />
            )}

            {convo.status === "resolved" && (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-resolved/30 bg-resolved-soft py-2.5 text-[12.5px] font-medium text-resolved">
                <CheckCircle2 size={15} /> Hazel resolved this conversation
              </div>
            )}
            {convo.status === "escalated" && (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-escalated/30 bg-escalated-soft py-2.5 text-[12.5px] font-medium text-escalated">
                <UserRound size={15} /> Handed off to a human teammate
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-border bg-canvas/70 px-6 py-3 backdrop-blur">
          <div className="mx-auto max-w-2xl">
            <Composer conversationId={id} customerId={convo.customerId} />
          </div>
        </div>
      </section>

      {/* Right: context rail */}
      <aside className="scrollbar-thin hidden min-h-0 overflow-y-auto bg-canvas/40 px-4 py-5 lg:block">
        <div className="space-y-4">
          <CustomerCard customerId={convo.customerId} channel={convo.channel} />
          {convo.orderId && <OrderContext orderId={convo.orderId} />}
          {showRail && (
            <div className="pt-1">
              <SourcesRail
                citations={reply.citations}
                loading={isOpen && !done && reply.citations.length === 0}
              />
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
