import { resolveReply } from "@/lib/engine/reply";
import type { ReplyEvent } from "@/lib/engine/stream";
import type { SourceType } from "@/lib/data/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALL_SOURCES: SourceType[] = [
  "helpcenter",
  "shopify",
  "stripe",
  "returns",
  "macros",
  "tickets",
];

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Break the reply into small chunks so it streams like a model is typing it.
function chunkText(text: string, size = 3): string[] {
  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += size) {
    chunks.push(text.slice(i, i + size));
  }
  return chunks;
}

export async function POST(req: Request): Promise<Response> {
  let message = "";
  let enabled: SourceType[] = ALL_SOURCES;

  try {
    const body = (await req.json()) as {
      message?: string;
      enabledSources?: SourceType[];
    };
    message = String(body.message ?? "");
    if (Array.isArray(body.enabledSources)) {
      enabled = body.enabledSources.filter((s): s is SourceType => ALL_SOURCES.includes(s));
    }
  } catch {
    // fall through with defaults
  }

  const resolved = resolveReply(message, enabled);
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: ReplyEvent) =>
        controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));

      // 1) "Reading your orders, billing, help center…"
      send({ type: "reading", sources: resolved.reading, category: resolved.category });
      await delay(750);

      // 2) Stream the drafted reply token by token.
      for (const chunk of chunkText(resolved.markdown)) {
        send({ type: "token", value: chunk });
        await delay(11);
      }

      // 3) Citations, actions, disposition, follow-ups, then close.
      send({ type: "citations", citations: resolved.citations });
      await delay(120);
      send({ type: "actions", actions: resolved.actions });
      await delay(120);
      send({
        type: "disposition",
        disposition: resolved.disposition,
        confidence: resolved.confidence,
        handoffReason: resolved.handoffReason,
      });
      await delay(80);
      send({ type: "followups", items: resolved.followups });
      send({ type: "done" });
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
