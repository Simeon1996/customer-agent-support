import type {
  AgentAction,
  DocKind,
  Disposition,
  SourceType,
} from "../data/types";

// A citation as the UI needs it: a flattened, display-ready view of a document.
export interface CitationView {
  index: number;
  documentId: string;
  sourceType: SourceType;
  kind: DocKind;
  title: string;
  snippet: string;
  body: string;
  author: string;
  authorId: string;
  timestamp: string;
  relative: string;
  url: string;
  location?: string;
  badge?: string;
}

// The streaming protocol between /api/reply and the client. One JSON object per
// line (NDJSON). Order:
//   reading → token* → citations → actions → disposition → followups → done
export type ReplyEvent =
  | { type: "reading"; sources: SourceType[]; category: string }
  | { type: "token"; value: string }
  | { type: "citations"; citations: CitationView[] }
  | { type: "actions"; actions: AgentAction[] }
  | { type: "disposition"; disposition: Disposition; confidence: number; handoffReason?: string }
  | { type: "followups"; items: string[] }
  | { type: "done" };

/**
 * Read an NDJSON stream from a fetch Response and invoke `onEvent` for each
 * parsed event, in order. Buffers partial lines, so events split across network
 * chunks are reassembled correctly.
 */
export async function parseReplyStream(
  response: Response,
  onEvent: (event: ReplyEvent) => void,
): Promise<void> {
  const reader = response.body?.getReader();
  if (!reader) return;

  const decoder = new TextDecoder();
  let buffer = "";

  const flushLine = (line: string) => {
    const trimmed = line.trim();
    if (trimmed) onEvent(JSON.parse(trimmed) as ReplyEvent);
  };

  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let newline: number;
    while ((newline = buffer.indexOf("\n")) >= 0) {
      flushLine(buffer.slice(0, newline));
      buffer = buffer.slice(newline + 1);
    }
  }

  buffer += decoder.decode();
  flushLine(buffer);
}
