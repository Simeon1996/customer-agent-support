// Core domain types for the Hazel demo corpus.
// Everything here is fictional data; no type touches a real integration.

export type SourceType =
  | "helpcenter"
  | "shopify"
  | "stripe"
  | "returns"
  | "macros"
  | "tickets";

export type SourceStatus = "connected" | "syncing" | "disabled";

export interface Source {
  id: SourceType;
  type: SourceType;
  name: string;
  /** Short human label for the kind of artifact, e.g. "orders", "articles". */
  unit: string;
  brandColor: string;
  status: SourceStatus;
  /** ISO timestamp, computed relative to "now" at load. */
  lastSync: string;
  docCount: number;
}

export type PersonKind = "customer" | "teammate" | "agent";
export type CustomerTier = "new" | "regular" | "vip";

export interface Person {
  id: string;
  name: string;
  role: string;
  initials: string;
  kind: PersonKind;
  /** Hex used for the avatar background. */
  color: string;
  /** Customer-only enrichment shown in the context rail. */
  tier?: CustomerTier;
  /** Lifetime value in cents. */
  lifetimeValue?: number;
  /** ISO timestamp of first order / signup. */
  memberSince?: string;
}

export type DocKind =
  | "article"
  | "policy"
  | "order"
  | "charge"
  | "macro"
  | "ticket";

export interface Document {
  id: string;
  sourceType: SourceType;
  kind: DocKind;
  title: string;
  /** One-line preview shown on collapsed source cards. */
  snippet: string;
  /** Longer excerpt shown when a source card is expanded. */
  body: string;
  authorId: string;
  /** ISO timestamp, computed relative to "now" at load. */
  timestamp: string;
  url: string;
  /** Contextual location, e.g. "#1043", "Billing FAQ", "RMA-228". */
  location?: string;
  /** Status pill, e.g. "Delivered", "Refunded", "v2 · current". */
  badge?: string;
}

export type AnswerBlockType = "paragraph" | "heading" | "bullets";

export interface AnswerBlock {
  type: AnswerBlockType;
  /** For paragraph / heading. May contain inline citation markers like [[1]]. */
  text?: string;
  /** For bullets. Each item may contain inline citation markers like [[1]]. */
  items?: string[];
}

export type ActionKind =
  | "refund"
  | "return-label"
  | "exchange"
  | "subscription-pause"
  | "tracking-shared"
  | "replacement"
  | "none";

export interface AgentAction {
  kind: ActionKind;
  /** Human label, e.g. "Refund of $18.00 issued". */
  label: string;
  /** Source whose connection backs this action; the action is dropped if off. */
  requires?: SourceType;
}

export type Disposition = "auto-resolve" | "needs-human";

export interface Scenario {
  id: string;
  /** Short label, e.g. "Shipping", "Billing". */
  category: string;
  /** Card title / intent summary. */
  title: string;
  /** The customer message that triggers this scenario. */
  sampleQuery: string;
  /** Lowercase keywords used by the matcher. */
  keywords: string[];
  blocks: AnswerBlock[];
  /** Ordered document ids; the marker [[1]] maps to citations[0]. */
  citations: string[];
  followUps: string[];
  /** 0..1 confidence in the drafted reply. */
  confidence: number;
  disposition: Disposition;
  /** Ordered list of actions Hazel took (or would take). */
  actions: AgentAction[];
  /** Why a human is needed; shown when disposition === "needs-human". */
  handoffReason?: string;
}

export type Channel = "chat" | "email" | "shopify" | "whatsapp";
export type ConversationStatus = "open" | "resolved" | "escalated";
export type MessageFrom = "customer" | "hazel" | "teammate";

export interface ThreadMessage {
  from: MessageFrom;
  text: string;
  /** ISO timestamp, computed relative to "now" at load. */
  timestamp: string;
}

export interface Conversation {
  id: string;
  customerId: string;
  channel: Channel;
  /** One-line intent shown in the inbox list. */
  subject: string;
  status: ConversationStatus;
  /** The scripted scenario this conversation maps to. */
  scenarioId: string;
  /** Optional order/account context to show in the rail. */
  orderId?: string;
  createdAt: string;
  messages: ThreadMessage[];
}

export interface ActivityItem {
  id: string;
  /** Customer the resolved conversation belonged to. */
  customerId: string;
  subject: string;
  /** How it ended. */
  outcome: ConversationStatus;
  /** ISO timestamp, computed relative to "now" at load. */
  timestamp: string;
  sourceTypes: SourceType[];
  /** Whether Hazel resolved it autonomously or a human did. */
  resolvedBy: "hazel" | "human";
}
