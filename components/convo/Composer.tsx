"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { getPerson } from "@/lib/data/people";

/** Reply *as the customer* to keep the conversation going. */
export function Composer({
  conversationId,
  customerId,
}: {
  conversationId: string;
  customerId: string;
}) {
  const sendCustomerMessage = useAppStore((s) => s.sendCustomerMessage);
  const [text, setText] = useState("");
  const firstName = getPerson(customerId).name.split(" ")[0];

  const submit = () => {
    if (!text.trim()) return;
    sendCustomerMessage(conversationId, text);
    setText("");
  };

  return (
    <div className="flex items-end gap-2 rounded-2xl border border-border bg-surface p-2 shadow-soft focus-within:border-accent/40">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        rows={1}
        placeholder={`Reply as ${firstName}…`}
        className="scrollbar-thin max-h-32 min-h-[40px] flex-1 resize-none bg-transparent px-2.5 py-2 text-[14px] text-ink outline-none placeholder:text-faint"
      />
      <button
        type="button"
        onClick={submit}
        disabled={!text.trim()}
        className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-ink px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Send size={14} /> Send
      </button>
    </div>
  );
}
