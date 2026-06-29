"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { parseReplyStream } from "@/lib/engine/stream";

// Survives React strict-mode's double effect invocation so we never fire two
// requests for the same draft. Keyed by conversation id + message count, so a
// new customer message correctly triggers a fresh draft.
const requested = new Set<string>();

/**
 * For an open conversation with no draft yet, POST the latest customer message
 * to /api/reply and stream Hazel's reply into the store. No-ops for resolved,
 * escalated, already-drafting, or unknown conversations (e.g. after a hard
 * reload, where session state is gone).
 */
export function useReply(id: string): void {
  // Subscribe to the signals that mean "a new draft is needed": a fresh message
  // arriving and the reply being reset to idle. Without these in the effect's
  // deps, replying to the *same* conversation would never re-fire the request.
  const messageCount = useAppStore((s) => s.getConversation(id)?.messages.length ?? 0);
  const replyStatus = useAppStore((s) => s.getConversation(id)?.reply.status);

  useEffect(() => {
    if (!id) return;

    const convo = useAppStore.getState().getConversation(id);
    if (!convo) return;
    if (convo.status !== "open") return;
    if (convo.reply.status !== "idle" || convo.reply.draft.length > 0) return;

    const lastCustomer = [...convo.messages].reverse().find((m) => m.from === "customer");
    if (!lastCustomer) return;

    const key = `${id}:${convo.messages.length}`;
    if (requested.has(key)) return;
    requested.add(key);

    const enabledSources = useAppStore.getState().enabledSourceTypes();

    (async () => {
      try {
        const res = await fetch("/api/reply", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            conversationId: id,
            message: lastCustomer.text,
            enabledSources,
          }),
        });
        await parseReplyStream(res, (event) => {
          const store = useAppStore.getState();
          switch (event.type) {
            case "reading":
              store.startReading(id, event.sources, event.category);
              break;
            case "token":
              store.appendToken(id, event.value);
              break;
            case "citations":
              store.setCitations(id, event.citations);
              break;
            case "actions":
              store.setActions(id, event.actions);
              break;
            case "disposition":
              store.setDisposition(id, event.disposition, event.confidence, event.handoffReason);
              break;
            case "followups":
              store.setFollowups(id, event.items);
              break;
            case "done":
              store.finishReply(id);
              break;
          }
        });
      } catch {
        useAppStore.getState().finishReply(id);
      }
    })();
  }, [id, messageCount, replyStatus]);
}
