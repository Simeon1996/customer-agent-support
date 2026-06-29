import { describe, it, expect } from "vitest";
import { parseReplyStream, type ReplyEvent } from "../stream";

/** Build a Response whose body streams `chunks` as separate network reads. */
function streamingResponse(chunks: string[]): Response {
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
  return new Response(body);
}

const EVENTS: ReplyEvent[] = [
  { type: "reading", sources: ["shopify", "helpcenter"], category: "Shipping" },
  { type: "token", value: "Hi " },
  { type: "token", value: "Maya" },
  { type: "citations", citations: [] },
  { type: "actions", actions: [{ kind: "tracking-shared", label: "Shared tracking" }] },
  { type: "disposition", disposition: "auto-resolve", confidence: 0.96 },
  { type: "followups", items: ["Change address?"] },
  { type: "done" },
];

describe("parseReplyStream", () => {
  it("parses NDJSON events in order", async () => {
    const ndjson = EVENTS.map((e) => JSON.stringify(e)).join("\n") + "\n";
    const received: ReplyEvent[] = [];
    await parseReplyStream(streamingResponse([ndjson]), (e) => received.push(e));
    expect(received).toEqual(EVENTS);
  });

  it("reassembles events split across chunk boundaries", async () => {
    const ndjson = EVENTS.map((e) => JSON.stringify(e)).join("\n") + "\n";
    // Slice into awkward 7-char chunks that cut through JSON objects.
    const chunks: string[] = [];
    for (let i = 0; i < ndjson.length; i += 7) chunks.push(ndjson.slice(i, i + 7));

    const received: ReplyEvent[] = [];
    await parseReplyStream(streamingResponse(chunks), (e) => received.push(e));
    expect(received).toEqual(EVENTS);
  });

  it("handles a final line with no trailing newline", async () => {
    const ndjson = EVENTS.map((e) => JSON.stringify(e)).join("\n");
    const received: ReplyEvent[] = [];
    await parseReplyStream(streamingResponse([ndjson]), (e) => received.push(e));
    expect(received).toHaveLength(EVENTS.length);
    expect(received[received.length - 1]).toEqual({ type: "done" });
  });
});
