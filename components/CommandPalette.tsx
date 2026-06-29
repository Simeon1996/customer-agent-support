"use client";

import { useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { Sparkles, Inbox, Boxes, BarChart3, MessageSquare } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { getPerson } from "@/lib/data/people";
import { SourceIcon } from "@/components/SourceIcon";

const NAV = [
  { href: "/", label: "Inbox", icon: Inbox },
  { href: "/connections", label: "Connections", icon: Boxes },
  { href: "/insights", label: "Insights", icon: BarChart3 },
];

const headingClass =
  "[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-faint";

const itemClass =
  "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-ink-soft data-[selected=true]:bg-subtle data-[selected=true]:text-ink";

export function CommandPalette() {
  const open = useAppStore((s) => s.commandOpen);
  const setOpen = useAppStore((s) => s.setCommandOpen);
  const conversations = useAppStore((s) => s.conversations);
  const sources = useAppStore((s) => s.sources);
  const select = useAppStore((s) => s.select);
  const router = useRouter();
  const [search, setSearch] = useState("");

  const act = (fn: () => void) => {
    setOpen(false);
    setSearch("");
    fn();
  };
  const openConversation = (id: string) =>
    act(() => {
      select(id);
      router.push("/");
    });
  const goTo = (href: string) => act(() => router.push(href));

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      shouldFilter
      overlayClassName="fixed inset-0 z-[60] bg-ink/25 backdrop-blur-[2px]"
      contentClassName="fixed left-1/2 top-[14vh] z-[61] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2"
      className="overflow-hidden rounded-2xl border border-border bg-surface shadow-pop"
    >
      <div className="flex items-center gap-2.5 border-b border-border px-4">
        <Sparkles size={16} className="text-accent" />
        <Command.Input
          value={search}
          onValueChange={setSearch}
          placeholder="Search conversations, sources, pages…"
          className="h-12 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-faint"
        />
        <kbd className="rounded-md border border-border bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted">
          ESC
        </kbd>
      </div>

      <Command.List className="scrollbar-thin max-h-[min(60vh,420px)] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-8 text-center text-[13px] text-muted">
          No matches.
        </Command.Empty>

        <Command.Group heading="Conversations" className={headingClass}>
          {conversations.map((c) => {
            const customer = getPerson(c.customerId);
            return (
              <Command.Item
                key={c.id}
                value={`convo ${customer.name} ${c.subject}`}
                onSelect={() => openConversation(c.id)}
                className={itemClass}
              >
                <MessageSquare size={15} className="text-faint" />
                <span className="flex-1 truncate">
                  <span className="font-medium text-ink">{customer.name}</span> — {c.subject}
                </span>
                <span className="font-mono text-[10px] text-faint">{c.status}</span>
              </Command.Item>
            );
          })}
        </Command.Group>

        <Command.Group heading="Go to" className={headingClass}>
          {NAV.map(({ href, label, icon: Icon }) => (
            <Command.Item
              key={href}
              value={`go ${label}`}
              onSelect={() => goTo(href)}
              className={itemClass}
            >
              <Icon size={15} className="text-faint" />
              {label}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Sources" className={headingClass}>
          {sources.map((src) => (
            <Command.Item
              key={src.id}
              value={`source ${src.name}`}
              onSelect={() => goTo("/connections")}
              className={itemClass}
            >
              <SourceIcon type={src.type} size={18} />
              <span className="flex-1">{src.name}</span>
              <span className="font-mono text-[10px] text-faint">
                {src.status === "disabled" ? "disabled" : "connected"}
              </span>
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
