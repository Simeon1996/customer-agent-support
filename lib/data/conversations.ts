import type { Conversation } from "./types";
import { isoAgo, minutes, hours, days } from "../time";

// The inbox. The first five are open and map to the showcase scenarios — open
// one and watch Hazel draft a cited reply. The rest are pre-resolved/escalated
// so every filter tab has content the moment the desk loads.
export const CONVERSATIONS: Conversation[] = [
  // ── Open: the five showcase conversations ─────────────────────────────────
  {
    id: "conv_maya",
    customerId: "p_maya",
    channel: "chat",
    subject: "Hasn't received order #1043 yet",
    status: "open",
    scenarioId: "shipping-delay",
    orderId: "d_order_1043",
    createdAt: isoAgo(minutes(4)),
    messages: [
      {
        from: "customer",
        text: "Hi, I ordered days ago and still don't have my coffee. Where is it?",
        timestamp: isoAgo(minutes(4)),
      },
    ],
  },
  {
    id: "conv_tom",
    customerId: "p_tom",
    channel: "email",
    subject: "Charged twice for order #2087",
    status: "open",
    scenarioId: "duplicate-charge",
    orderId: "d_order_2087",
    createdAt: isoAgo(minutes(11)),
    messages: [
      {
        from: "customer",
        text: "I think I was charged twice for my order — can you check? I only meant to buy it once.",
        timestamp: isoAgo(minutes(11)),
      },
    ],
  },
  {
    id: "conv_priya",
    customerId: "p_priya",
    channel: "chat",
    subject: "Wrong grind on order #1108",
    status: "open",
    scenarioId: "wrong-grind",
    orderId: "d_order_1108",
    createdAt: isoAgo(minutes(23)),
    messages: [
      {
        from: "customer",
        text: "I ordered whole bean by mistake — I needed espresso grind. Can I swap it?",
        timestamp: isoAgo(minutes(23)),
      },
    ],
  },
  {
    id: "conv_daniel",
    customerId: "p_daniel",
    channel: "chat",
    subject: "Wants to pause subscription SUB-318",
    status: "open",
    scenarioId: "pause-subscription",
    orderId: "d_sub_daniel",
    createdAt: isoAgo(minutes(38)),
    messages: [
      {
        from: "customer",
        text: "I'm traveling for a while — can I pause my coffee subscription?",
        timestamp: isoAgo(minutes(38)),
      },
    ],
  },
  {
    id: "conv_grace",
    customerId: "p_grace",
    channel: "whatsapp",
    subject: "Beans arrived stale / broken seal",
    status: "open",
    scenarioId: "stale-beans",
    orderId: "d_order_1190",
    createdAt: isoAgo(hours(1)),
    messages: [
      {
        from: "customer",
        text: "My beans arrived with a broken seal and they taste stale. I'm pretty disappointed.",
        timestamp: isoAgo(hours(1)),
      },
    ],
  },

  // ── Pre-resolved by Hazel ─────────────────────────────────────────────────
  {
    id: "conv_noah",
    customerId: "p_noah",
    channel: "email",
    subject: "Tracking hadn't moved — resolved",
    status: "resolved",
    scenarioId: "shipping-delay",
    createdAt: isoAgo(hours(5)),
    messages: [
      {
        from: "customer",
        text: "My tracking hasn't updated in two days. Is my order lost?",
        timestamp: isoAgo(hours(5)),
      },
      {
        from: "hazel",
        text: "Not lost at all, Noah! Your label was created and the carrier just hadn't scanned it yet — that's common during our peak roasting weeks. It's moving now and should reach you tomorrow. I'll keep an eye on it and reach out if anything changes. ☕",
        timestamp: isoAgo(hours(5) - 1),
      },
    ],
  },
  {
    id: "conv_sofia",
    customerId: "p_sofia",
    channel: "chat",
    subject: "Received wrong roast — exchanged",
    status: "resolved",
    scenarioId: "wrong-grind",
    orderId: "d_order_1175",
    createdAt: isoAgo(days(1)),
    messages: [
      {
        from: "customer",
        text: "I think I got the wrong roast in my gift box — can I exchange it?",
        timestamp: isoAgo(days(1)),
      },
      {
        from: "hazel",
        text: "So sorry about the mix-up, Sofia! I've created an exchange and emailed you a prepaid label, and the correct roast is shipping today so you're not left waiting. No need to send the other one back before it arrives.",
        timestamp: isoAgo(days(1) - 2),
      },
    ],
  },

  // ── Escalated to a human ──────────────────────────────────────────────────
  {
    id: "conv_ahmed",
    customerId: "p_ahmed",
    channel: "chat",
    subject: "Quality complaint — needs goodwill call",
    status: "escalated",
    scenarioId: "stale-beans",
    createdAt: isoAgo(hours(3)),
    messages: [
      {
        from: "customer",
        text: "This is my second order and again it tastes off. Honestly considering a chargeback.",
        timestamp: isoAgo(hours(3)),
      },
      {
        from: "hazel",
        text: "I'm so sorry, Ahmed — a second issue is absolutely not okay, and I want to make this right. A free replacement is covered, but given the history I've routed this to a teammate to decide on the right goodwill gesture for you.",
        timestamp: isoAgo(hours(3) - 1),
      },
      {
        from: "teammate",
        text: "Hi Ahmed, this is Renee — I'm personally handling this. I've shipped a fresh replacement and added account credit. Thank you for sticking with us.",
        timestamp: isoAgo(hours(2)),
      },
    ],
  },
];

const CONVERSATIONS_BY_ID = new Map(CONVERSATIONS.map((c) => [c.id, c]));

export function getConversationSeed(id: string): Conversation | undefined {
  return CONVERSATIONS_BY_ID.get(id);
}
