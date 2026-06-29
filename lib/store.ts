import { create } from "zustand";
import { SOURCES } from "./data/sources";
import { CONVERSATIONS } from "./data/conversations";
import { SEED_ACTIVITY } from "./data/activity";
import { getPerson } from "./data/people";
import { uid } from "./utils";
import type {
  ActivityItem,
  AgentAction,
  Conversation,
  ConversationStatus,
  Disposition,
  Source,
  SourceType,
} from "./data/types";
import type { CitationView } from "./engine/stream";

export type ReplyStatus = "idle" | "reading" | "streaming" | "done";

/** Hazel's in-progress draft for a conversation, separate from sent messages. */
export interface ReplyState {
  status: ReplyStatus;
  reading: SourceType[];
  category?: string;
  draft: string;
  citations: CitationView[];
  confidence?: number;
  disposition?: Disposition;
  actions: AgentAction[];
  handoffReason?: string;
  followups: string[];
}

export interface ConversationState extends Conversation {
  reply: ReplyState;
}

export type InboxFilter = "all" | "needs-human" | "resolved";

function freshReply(): ReplyState {
  return {
    status: "idle",
    reading: [],
    draft: "",
    citations: [],
    actions: [],
    followups: [],
  };
}

function stripMarkers(markdown: string): string {
  return markdown
    .replace(/\[\[\d+\]\]/g, "")
    .replace(/##\s+/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/ {2,}/g, " ")
    .replace(/\s+([.,;:])/g, "$1")
    .trim();
}

interface AppState {
  sources: Source[];
  conversations: ConversationState[];
  activity: ActivityItem[];
  selectedId: string | null;
  filter: InboxFilter;

  /** ⌘K command palette visibility. */
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;

  setFilter: (filter: InboxFilter) => void;
  select: (id: string | null) => void;

  enabledSourceTypes: () => SourceType[];
  toggleSource: (type: SourceType) => void;

  getConversation: (id: string) => ConversationState | undefined;

  // Reply lifecycle (driven by the NDJSON stream).
  startReading: (id: string, sources: SourceType[], category: string) => void;
  appendToken: (id: string, value: string) => void;
  setCitations: (id: string, citations: CitationView[]) => void;
  setActions: (id: string, actions: AgentAction[]) => void;
  setDisposition: (
    id: string,
    disposition: Disposition,
    confidence: number,
    handoffReason?: string,
  ) => void;
  setFollowups: (id: string, items: string[]) => void;
  finishReply: (id: string) => void;

  // Operator actions.
  send: (id: string, overrideText?: string) => void;
  handoff: (id: string, teammateId: string) => void;
  sendCustomerMessage: (id: string, text: string) => void;
}

function patch(
  conversations: ConversationState[],
  id: string,
  fn: (c: ConversationState) => ConversationState,
): ConversationState[] {
  return conversations.map((c) => (c.id === id ? fn(c) : c));
}

function patchReply(
  conversations: ConversationState[],
  id: string,
  fn: (r: ReplyState) => ReplyState,
): ConversationState[] {
  return patch(conversations, id, (c) => ({ ...c, reply: fn(c.reply) }));
}

function logResolution(
  c: ConversationState,
  outcome: ConversationStatus,
  resolvedBy: "hazel" | "human",
): ActivityItem {
  return {
    id: uid("act"),
    customerId: c.customerId,
    subject: c.subject,
    outcome,
    timestamp: new Date().toISOString(),
    sourceTypes: [...new Set(c.reply.citations.map((x) => x.sourceType))],
    resolvedBy,
  };
}

export const useAppStore = create<AppState>((set, get) => ({
  sources: SOURCES.map((s) => ({ ...s })),
  conversations: CONVERSATIONS.map((c) => ({
    ...c,
    messages: c.messages.map((m) => ({ ...m })),
    reply: freshReply(),
  })),
  activity: [...SEED_ACTIVITY],
  selectedId: null,
  filter: "all",

  commandOpen: false,
  setCommandOpen: (open) => set({ commandOpen: open }),

  setFilter: (filter) => set({ filter }),
  select: (id) => set({ selectedId: id }),

  enabledSourceTypes: () =>
    get()
      .sources.filter((s) => s.status !== "disabled")
      .map((s) => s.type),

  toggleSource: (type) =>
    set((state) => ({
      sources: state.sources.map((s) =>
        s.type === type
          ? { ...s, status: s.status === "disabled" ? "connected" : "disabled" }
          : s,
      ),
    })),

  getConversation: (id) => get().conversations.find((c) => c.id === id),

  startReading: (id, sources, category) =>
    set((state) => ({
      conversations: patchReply(state.conversations, id, (r) => ({
        ...r,
        status: "reading",
        reading: sources,
        category,
      })),
    })),

  appendToken: (id, value) =>
    set((state) => ({
      conversations: patchReply(state.conversations, id, (r) => ({
        ...r,
        status: "streaming",
        draft: r.draft + value,
      })),
    })),

  setCitations: (id, citations) =>
    set((state) => ({
      conversations: patchReply(state.conversations, id, (r) => ({ ...r, citations })),
    })),

  setActions: (id, actions) =>
    set((state) => ({
      conversations: patchReply(state.conversations, id, (r) => ({ ...r, actions })),
    })),

  setDisposition: (id, disposition, confidence, handoffReason) =>
    set((state) => ({
      conversations: patchReply(state.conversations, id, (r) => ({
        ...r,
        disposition,
        confidence,
        handoffReason,
      })),
    })),

  setFollowups: (id, items) =>
    set((state) => ({
      conversations: patchReply(state.conversations, id, (r) => ({ ...r, followups: items })),
    })),

  finishReply: (id) =>
    set((state) => ({
      conversations: patchReply(state.conversations, id, (r) => ({ ...r, status: "done" })),
    })),

  send: (id, overrideText) =>
    set((state) => {
      const convo = state.conversations.find((c) => c.id === id);
      if (!convo) return {};
      const text =
        overrideText !== undefined ? overrideText.trim() : stripMarkers(convo.reply.draft);
      const now = new Date().toISOString();
      return {
        conversations: patch(state.conversations, id, (c) => ({
          ...c,
          status: "resolved",
          messages: text
            ? [...c.messages, { from: "hazel", text, timestamp: now }]
            : c.messages,
        })),
        activity: [logResolution(convo, "resolved", "hazel"), ...state.activity],
      };
    }),

  handoff: (id, teammateId) =>
    set((state) => {
      const convo = state.conversations.find((c) => c.id === id);
      if (!convo) return {};
      const teammate = getPerson(teammateId);
      const now = new Date().toISOString();
      const note = {
        from: "hazel" as const,
        text: `Routed to ${teammate.name} (${teammate.role}) for review. They'll follow up with you shortly.`,
        timestamp: now,
      };
      return {
        conversations: patch(state.conversations, id, (c) => ({
          ...c,
          status: "escalated",
          messages: [...c.messages, note],
        })),
        activity: [logResolution(convo, "escalated", "human"), ...state.activity],
      };
    }),

  sendCustomerMessage: (id, text) =>
    set((state) => {
      const trimmed = text.trim();
      if (!trimmed) return {};
      return {
        conversations: patch(state.conversations, id, (c) => ({
          ...c,
          status: "open",
          messages: [
            ...c.messages,
            { from: "customer", text: trimmed, timestamp: new Date().toISOString() },
          ],
          // Reset the draft so a fresh reply is generated for the new message.
          reply: freshReply(),
        })),
      };
    }),
}));

export { stripMarkers };
