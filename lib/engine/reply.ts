import { matchScenario, buildFallback } from "./match";
import { getDocument } from "../data/documents";
import { getPerson } from "../data/people";
import { SOURCE_LABEL } from "../data/sources";
import { relativeTime } from "../time";
import type {
  AgentAction,
  AnswerBlock,
  Disposition,
  Document,
  Scenario,
  SourceType,
} from "../data/types";
import type { CitationView } from "./stream";

export interface ResolvedReply {
  scenarioId: string;
  category: string;
  /** Source types to show in the "reading…" animation. */
  reading: SourceType[];
  /** The reply as a small markdown subset (headings, bullets, bold, code, [[n]]). */
  markdown: string;
  citations: CitationView[];
  confidence: number;
  disposition: Disposition;
  actions: AgentAction[];
  handoffReason?: string;
  followups: string[];
}

function rewriteMarkers(blocks: AnswerBlock[], remap: Map<number, number>): AnswerBlock[] {
  const rewrite = (text: string): string =>
    text
      .replace(/\[\[(\d+)\]\]/g, (_, d: string) => {
        const next = remap.get(Number(d));
        return next ? `[[${next}]]` : "";
      })
      // tidy any spacing left by a removed marker
      .replace(/ {2,}/g, " ")
      .replace(/\s+([.,;:])/g, "$1");

  return blocks.map((block) => {
    if (block.type === "bullets") {
      return { ...block, items: (block.items ?? []).map(rewrite) };
    }
    return { ...block, text: rewrite(block.text ?? "") };
  });
}

function serializeBlocks(blocks: AnswerBlock[]): string {
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.type === "heading") {
      parts.push(`## ${block.text ?? ""}`);
    } else if (block.type === "bullets") {
      parts.push((block.items ?? []).map((item) => `- ${item}`).join("\n"));
    } else {
      parts.push(block.text ?? "");
    }
  }
  return parts.join("\n\n");
}

/**
 * Turn a customer message + the set of enabled sources into a fully resolved,
 * display-ready reply. Scripted scenarios and corpus fallbacks both run through
 * the same citation filtering + renumbering. Disabling a connector removes its
 * citations, drops any action it backed (e.g. no Stripe → no refund), and, when
 * that leaves Hazel unable to act, routes the conversation to a human.
 */
export function resolveReply(message: string, enabled: SourceType[]): ResolvedReply {
  const enabledSet = new Set(enabled);
  const match = matchScenario(message);
  const scenario: Scenario = match.confident ? match.scenario : buildFallback(message, enabled);

  // Keep only citations whose document exists and whose source is enabled.
  const kept: { doc: Document; oldIndex: number }[] = [];
  scenario.citations.forEach((docId, i) => {
    const doc = getDocument(docId);
    if (doc && enabledSet.has(doc.sourceType)) {
      kept.push({ doc, oldIndex: i + 1 });
    }
  });

  const remap = new Map<number, number>();
  kept.forEach((k, idx) => remap.set(k.oldIndex, idx + 1));

  const citations: CitationView[] = kept.map((k, idx) => {
    const doc = k.doc;
    const person = getPerson(doc.authorId);
    return {
      index: idx + 1,
      documentId: doc.id,
      sourceType: doc.sourceType,
      kind: doc.kind,
      title: doc.title,
      snippet: doc.snippet,
      body: doc.body,
      author: person.name,
      authorId: person.id,
      timestamp: doc.timestamp,
      relative: relativeTime(doc.timestamp),
      url: doc.url,
      location: doc.location,
      badge: doc.badge,
    };
  });

  // Actions whose backing source is disabled can't run.
  const actions = scenario.actions.filter((a) => !a.requires || enabledSet.has(a.requires));
  const droppedAction = scenario.actions.find((a) => a.requires && !enabledSet.has(a.requires));

  let confidence = scenario.confidence;
  let disposition = scenario.disposition;
  let handoffReason = scenario.handoffReason;

  // A disabled source that blocks an action forces a hand-off.
  if (droppedAction?.requires) {
    disposition = "needs-human";
    confidence = Math.min(confidence, 0.5);
    handoffReason = `Hazel normally handles this automatically, but ${SOURCE_LABEL[droppedAction.requires]} is disconnected, so it can't complete the required action (“${droppedAction.label}”). Reconnect it on the Connections page, or have a teammate take it.`;
  } else if (scenario.citations.length > 0 && kept.length === 0) {
    // Every source this answer relied on is turned off.
    disposition = "needs-human";
    confidence = Math.min(confidence, 0.4);
    handoffReason =
      "The sources Hazel needs for this answer are all disconnected, so it can't cite or verify anything. Re-enable a connection on the Connections page.";
  }

  const markdown = serializeBlocks(rewriteMarkers(scenario.blocks, remap));

  const citedSources = [...new Set(citations.map((c) => c.sourceType))];
  const reading = citedSources.length > 0 ? citedSources : enabled.slice(0, 4);

  return {
    scenarioId: scenario.id,
    category: scenario.category,
    reading,
    markdown,
    citations,
    confidence,
    disposition,
    actions,
    handoffReason,
    followups: scenario.followUps,
  };
}

// Exported for the route handler's streaming loop and for tests.
export { serializeBlocks };
