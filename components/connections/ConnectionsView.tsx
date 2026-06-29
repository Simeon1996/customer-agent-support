"use client";

import { Info } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { ConnectorCard } from "./ConnectorCard";

export function ConnectionsView() {
  const sources = useAppStore((s) => s.sources);
  const connected = sources.filter((s) => s.status !== "disabled").length;

  return (
    <div className="scrollbar-thin h-full overflow-y-auto">
      <div className="mx-auto max-w-4xl px-8 py-10">
        <header className="mb-8">
          <h1 className="font-serif text-[26px] font-semibold tracking-[-0.01em] text-ink">
            Connections
          </h1>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted">
            The systems Hazel reads and cites when drafting a reply. {connected} of {sources.length}{" "}
            connected. Toggle one off and re-open a conversation — Hazel drops its citations, can&rsquo;t
            run any action it powered, and routes to a human when it&rsquo;s left unable to act.
          </p>
        </header>

        <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-accent/20 bg-accent-soft px-4 py-3">
          <Info size={16} className="mt-0.5 shrink-0 text-accent" />
          <p className="text-[12.5px] leading-relaxed text-ink-soft">
            Everything here is fictional — there are no real Shopify, Stripe, or Zendesk
            integrations. Toggling a source only changes what Hazel can cite and do inside this demo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {sources.map((source) => (
            <ConnectorCard key={source.id} source={source} />
          ))}
        </div>
      </div>
    </div>
  );
}
