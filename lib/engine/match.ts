import { SCENARIOS } from "../data/scenarios";
import { DOCUMENTS } from "../data/documents";
import type { Document, Scenario, SourceType } from "../data/types";

export interface ScenarioMatch {
  scenario: Scenario;
  confident: boolean;
  score: number;
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * Score each scenario by how many of its keywords appear in the customer
 * message. Multi-word keywords are weighted more (they're stronger signals).
 * The best scenario is returned; `confident` is false when nothing meaningful
 * matched, which is the caller's cue to fall back to a corpus search.
 */
export function matchScenario(message: string): ScenarioMatch {
  // Pad so keywords match on whole-word/phrase boundaries — otherwise a short
  // keyword like "swap" wouldn't, but "track" could match inside "tracker".
  const padded = ` ${normalize(message)} `;

  let best: Scenario = SCENARIOS[0];
  let bestScore = 0;

  for (const scenario of SCENARIOS) {
    let score = 0;
    for (const keyword of scenario.keywords) {
      if (padded.includes(` ${keyword} `)) {
        score += keyword.includes(" ") ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = scenario;
    }
  }

  return { scenario: best, confident: bestScore >= 1, score: bestScore };
}

const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "for", "our", "we", "of", "to", "in", "on",
  "is", "are", "do", "does", "how", "what", "why", "where", "when", "who",
  "did", "was", "were", "i", "my", "me", "with", "about", "this", "that",
  "can", "you", "your", "it", "its", "be", "have", "has", "im", "ive",
]);

function tokenize(message: string): string[] {
  return normalize(message)
    .split(" ")
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
}

function scoreDocument(doc: Document, tokens: string[]): number {
  const haystack = `${doc.title} ${doc.snippet} ${doc.body} ${doc.location ?? ""}`.toLowerCase();
  let score = 0;
  for (const token of tokens) {
    if (haystack.includes(token)) score += 1;
  }
  return score;
}

/**
 * Assemble a believable "here's what I found" draft from the corpus for customer
 * messages that didn't match a scripted scenario. Only documents from `enabled`
 * sources are considered, so toggling a connector visibly changes the draft.
 * Confidence is derived from how strongly the corpus matched; with nothing to
 * cite (no match, or all sources off) the draft routes to a human.
 */
export function buildFallback(message: string, enabled: SourceType[]): Scenario {
  const enabledSet = new Set(enabled);
  const pool = DOCUMENTS.filter((d) => enabledSet.has(d.sourceType));
  const tokens = tokenize(message);

  const ranked = pool
    .map((doc) => ({ doc, score: scoreDocument(doc, tokens) }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      // tie-break: most recent first
      return new Date(b.doc.timestamp).getTime() - new Date(a.doc.timestamp).getTime();
    });

  const matched = ranked.filter((r) => r.score > 0);
  const chosen = matched.slice(0, 3).map((r) => r.doc);

  if (chosen.length === 0) {
    return {
      id: "fallback",
      category: "Needs review",
      title: message.trim() || "New message",
      sampleQuery: message,
      keywords: [],
      citations: [],
      followUps: SCENARIOS.map((s) => s.sampleQuery).slice(0, 3),
      confidence: 0.2,
      disposition: "needs-human",
      handoffReason:
        pool.length === 0
          ? "Every source is currently disabled, so there's nothing for Hazel to read. Re-enable a connection and try again."
          : "Hazel couldn't confidently match this message to anything in the connected sources, so it's routing to a teammate.",
      actions: [
        { kind: "none", label: "No actions taken — routed to a teammate" },
      ],
      blocks: [
        {
          type: "paragraph",
          text: "I want to make sure you get the right answer here, so I'm bringing in a teammate who can help. They'll follow up shortly.",
        },
      ],
    };
  }

  // Confidence scales with the strength of the top match, capped below the
  // scripted scenarios so a fallback never looks more certain than a real one.
  const topScore = matched[0]?.score ?? 0;
  const confidence = Math.min(0.82, 0.45 + topScore * 0.12);

  return {
    id: "fallback",
    category: "Search",
    title: message.trim() || "New message",
    sampleQuery: message,
    keywords: [],
    citations: chosen.map((d) => d.id),
    followUps: SCENARIOS.map((s) => s.sampleQuery).slice(0, 3),
    confidence,
    disposition: confidence >= 0.6 ? "auto-resolve" : "needs-human",
    handoffReason:
      confidence >= 0.6
        ? undefined
        : "Hazel found related material but isn't fully confident — a teammate should confirm before sending.",
    actions: [],
    blocks: [
      {
        type: "paragraph",
        text: `Thanks for reaching out! Here's what I found that should help with “${message.trim()}”:`,
      },
      {
        type: "bullets",
        items: chosen.map((doc, i) => `**${doc.title}** — ${doc.snippet}[[${i + 1}]]`),
      },
      {
        type: "paragraph",
        text: "If that doesn't fully cover it, just reply and I'll dig deeper or loop in a teammate.",
      },
    ],
  };
}
