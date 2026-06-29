"use client";

import { useEffect, useState } from "react";
import { relativeTime, clockTime } from "@/lib/time";

/**
 * Renders a relative ("5 minutes ago") or clock ("2:14 PM") timestamp on the
 * client only. The corpus seeds timestamps from `Date.now()` at import, so the
 * value differs between the server prerender and the client — computing it after
 * mount keeps hydration clean.
 */
export function Time({
  iso,
  kind = "relative",
  strip = false,
}: {
  iso: string;
  kind?: "relative" | "clock";
  strip?: boolean;
}) {
  const [text, setText] = useState("");

  useEffect(() => {
    const value = kind === "clock" ? clockTime(iso) : relativeTime(iso);
    setText(strip ? value.replace(" ago", "") : value);
  }, [iso, kind, strip]);

  return <span suppressHydrationWarning>{text}</span>;
}
