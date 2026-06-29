"use client";

import { useState } from "react";
import { Send, Pencil, UserRound, ChevronDown, AlertTriangle, X } from "lucide-react";
import { useAppStore, stripMarkers } from "@/lib/store";
import { TEAMMATES } from "@/lib/data/people";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";
import type { Disposition } from "@/lib/data/types";

export function DispositionBar({
  conversationId,
  disposition,
  draft,
  handoffReason,
}: {
  conversationId: string;
  disposition: Disposition;
  draft: string;
  handoffReason?: string;
}) {
  const send = useAppStore((s) => s.send);
  const handoff = useAppStore((s) => s.handoff);

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const needsHuman = disposition === "needs-human";

  const startEdit = () => {
    setText(stripMarkers(draft));
    setEditing(true);
  };

  if (editing) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-3 shadow-soft">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          className="scrollbar-thin w-full resize-none rounded-xl border border-border bg-canvas px-3 py-2.5 text-[14px] leading-relaxed text-ink outline-none focus:border-accent/50"
        />
        <div className="mt-2.5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-medium text-muted transition-colors hover:bg-subtle hover:text-ink"
          >
            <X size={14} /> Cancel
          </button>
          <button
            type="button"
            onClick={() => send(conversationId, text)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-[13px] font-semibold text-white shadow-soft transition-colors hover:bg-accent-deep"
          >
            <Send size={14} /> Send edited reply
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {needsHuman && handoffReason && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-attention/30 bg-attention-soft px-3.5 py-3">
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-attention" />
          <div>
            <p className="text-[12.5px] font-semibold text-ink">Hazel is routing this to a human</p>
            <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-soft">{handoffReason}</p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {needsHuman ? (
          <TeammateMenu
            primary
            open={menuOpen}
            setOpen={setMenuOpen}
            onPick={(tid) => handoff(conversationId, tid)}
          />
        ) : (
          <button
            type="button"
            onClick={() => send(conversationId)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-[13px] font-semibold text-white shadow-soft transition-colors hover:bg-accent-deep"
          >
            <Send size={14} /> Send reply
          </button>
        )}

        <button
          type="button"
          onClick={startEdit}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-[13px] font-medium text-ink-soft shadow-soft transition-colors hover:border-border-strong hover:text-ink"
        >
          <Pencil size={14} /> Edit
        </button>

        {needsHuman ? (
          <button
            type="button"
            onClick={() => send(conversationId)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-medium text-muted transition-colors hover:bg-subtle hover:text-ink"
          >
            Send anyway
          </button>
        ) : (
          <TeammateMenu
            open={menuOpen}
            setOpen={setMenuOpen}
            onPick={(tid) => handoff(conversationId, tid)}
          />
        )}
      </div>
    </div>
  );
}

function TeammateMenu({
  primary = false,
  open,
  setOpen,
  onPick,
}: {
  primary?: boolean;
  open: boolean;
  setOpen: (v: boolean) => void;
  onPick: (teammateId: string) => void;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-semibold shadow-soft transition-colors",
          primary
            ? "bg-attention text-white hover:bg-attention/90"
            : "border border-border bg-surface font-medium text-ink-soft hover:border-border-strong hover:text-ink",
        )}
      >
        <UserRound size={14} /> {primary ? "Hand off to human" : "Hand off"}
        <ChevronDown size={13} className={cn("transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-[calc(100%+6px)] z-20 w-60 overflow-hidden rounded-xl border border-border bg-surface p-1.5 shadow-pop">
            <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
              Assign to
            </p>
            {TEAMMATES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setOpen(false);
                  onPick(t.id);
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-subtle"
              >
                <Avatar personId={t.id} size={26} />
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-medium text-ink">{t.name}</span>
                  <span className="block text-[11px] text-muted">{t.role}</span>
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
