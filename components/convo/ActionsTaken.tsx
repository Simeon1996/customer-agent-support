import {
  BadgeDollarSign,
  PackageCheck,
  Repeat,
  PauseCircle,
  Truck,
  Gift,
  CircleDashed,
  type LucideIcon,
} from "lucide-react";
import type { AgentAction, ActionKind } from "@/lib/data/types";
import { cn } from "@/lib/utils";

const ICONS: Record<ActionKind, LucideIcon> = {
  refund: BadgeDollarSign,
  "return-label": PackageCheck,
  exchange: Repeat,
  "subscription-pause": PauseCircle,
  "tracking-shared": Truck,
  replacement: Gift,
  none: CircleDashed,
};

export function ActionsTaken({ actions }: { actions: AgentAction[] }) {
  if (actions.length === 0) return null;

  return (
    <div>
      <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">
        Actions
      </p>
      <ul className="space-y-1.5">
        {actions.map((action, i) => {
          const Icon = ICONS[action.kind];
          const isNone = action.kind === "none";
          return (
            <li
              key={i}
              className={cn(
                "flex items-center gap-2.5 rounded-xl border px-3 py-2 text-[12.5px]",
                isNone
                  ? "border-dashed border-border bg-canvas text-muted"
                  : "border-resolved/30 bg-resolved-soft text-ink-soft",
              )}
            >
              <Icon
                size={15}
                className={cn("shrink-0", isNone ? "text-faint" : "text-resolved")}
              />
              <span className="font-medium">{action.label}</span>
              {!isNone && (
                <span className="ml-auto font-mono text-[10px] uppercase tracking-wide text-resolved">
                  done
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
