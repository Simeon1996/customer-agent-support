"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Inbox, Boxes, BarChart3 } from "lucide-react";
import { HazelLogo } from "@/components/HazelLogo";
import { SourceIcon } from "@/components/SourceIcon";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Inbox", icon: Inbox },
  { href: "/connections", label: "Connections", icon: Boxes },
  { href: "/insights", label: "Insights", icon: BarChart3 },
] as const;

function compactCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`;
  return String(n);
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const sources = useAppStore((s) => s.sources);
  const conversations = useAppStore((s) => s.conversations);

  const openCount = conversations.filter((c) => c.status === "open").length;
  const connected = sources.filter((s) => s.status !== "disabled").length;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" || pathname.startsWith("/c/") : pathname.startsWith(href);

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-border bg-surface">
      <div className="flex h-16 items-center px-5">
        <Link
          href="/"
          className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          <HazelLogo />
        </Link>
      </div>

      <nav className="px-3 pt-2">
        <ul className="space-y-0.5">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] font-medium transition-colors",
                    active
                      ? "bg-accent-soft text-accent-ink"
                      : "text-ink-soft hover:bg-subtle hover:text-ink",
                  )}
                >
                  <Icon size={16} strokeWidth={2} className={active ? "text-accent" : "text-faint"} />
                  {label}
                  {href === "/" && openCount > 0 && (
                    <span className="ml-auto rounded-full bg-accent px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-white">
                      {openCount}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-7 flex items-center justify-between px-5 pb-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
          Connected
        </span>
        <span className="font-mono text-[10px] text-faint">{connected}/6</span>
      </div>

      <div className="scrollbar-thin flex-1 overflow-y-auto px-3 pb-4">
        <ul className="space-y-0.5">
          {sources.map((source) => {
            const disabled = source.status === "disabled";
            return (
              <li key={source.id}>
                <button
                  type="button"
                  onClick={() => router.push("/connections")}
                  className={cn(
                    "group flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-subtle",
                    disabled && "opacity-45",
                  )}
                >
                  <SourceIcon type={source.type} size={20} />
                  <span className="flex-1 truncate text-[12.5px] font-medium text-ink-soft">
                    {source.name}
                  </span>
                  {disabled ? (
                    <span className="font-mono text-[10px] text-faint">off</span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] text-faint opacity-0 transition-opacity group-hover:opacity-100">
                        {compactCount(source.docCount)}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-resolved shadow-[0_0_0_3px_rgba(95,139,106,0.14)]" />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-border px-5 py-3.5">
        <div className="flex items-center gap-2 text-[11.5px] text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-resolved opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-resolved" />
          </span>
          <span>Hazel is on duty</span>
        </div>
      </div>
    </aside>
  );
}
