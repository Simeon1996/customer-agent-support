import type { Scenario } from "./types";

// The scripted resolutions Hazel can produce. Each maps an incoming customer
// message to a cited reply, a confidence score, a disposition, and the actions
// Hazel took. Inline [[n]] markers map to the citations array (1-indexed).
export const SCENARIOS: Scenario[] = [
  // 1 ── Shipping: "where's my order?" → confident auto-resolve ──────────────
  {
    id: "shipping-delay",
    category: "Shipping",
    title: "Where's my order?",
    sampleQuery: "Hi, I ordered days ago and still don't have my coffee. Where is it?",
    keywords: [
      "where is my order",
      "where's my order",
      "wheres my order",
      "track",
      "tracking",
      "shipping",
      "shipped",
      "still don't have",
      "hasn't arrived",
      "package",
      "delivery",
      "delayed",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Hi Maya — good news, your coffee is already on its way! Order **#1043** (Ethiopia Guji, 12oz whole bean) shipped two days ago via USPS Priority and is **out for delivery today**, expected by 8pm[[1]].",
      },
      {
        type: "paragraph",
        text: "Here's your live tracking so you can follow it to the door: `9400 1000 0000 1043 77`. Our standard window is 3–5 business days, so this is right on schedule[[2]].",
      },
      {
        type: "paragraph",
        text: "If it hasn't shown up by tonight, just reply here and I'll open a trace with the carrier right away. ☕",
      },
    ],
    citations: ["d_order_1043", "d_hc_shipping"],
    followUps: [
      "Can I change the delivery address?",
      "What happens if it doesn't arrive today?",
      "Can I add a bag to this order before it's delivered?",
    ],
    confidence: 0.96,
    disposition: "auto-resolve",
    actions: [
      { kind: "tracking-shared", label: "Shared live tracking link", requires: "shopify" },
    ],
  },

  // 2 ── Billing: "charged twice" → auto-resolve + refund ────────────────────
  {
    id: "duplicate-charge",
    category: "Billing",
    title: "Charged twice",
    sampleQuery: "I think I was charged twice for my order — can you check?",
    keywords: [
      "charged twice",
      "double charged",
      "duplicate charge",
      "two charges",
      "charged me twice",
      "billed twice",
      "extra charge",
      "double billed",
      "refund",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "You're right, Tom — I'm sorry about that. I can see **two captured charges of $36.00** on order **#2087**, about 90 seconds apart on the same card ••4242. The first authorization timed out and the retry went through, so both settled[[1]].",
      },
      {
        type: "paragraph",
        text: "Your order only shipped once[[2]], so the second charge is a true duplicate. I've **refunded $36.00** back to your Visa ••4242 — it'll post in **5–7 business days**[[3]].",
      },
      {
        type: "paragraph",
        text: "Nothing else you need to do. Thanks for flagging it, and sorry for the scare!",
      },
    ],
    citations: ["d_charge_dup", "d_order_2087", "d_hc_billing"],
    followUps: [
      "Can you send me a receipt for the refund?",
      "Will this affect my subscription billing?",
      "Why did the first charge fail?",
    ],
    confidence: 0.94,
    disposition: "auto-resolve",
    actions: [
      { kind: "refund", label: "Refund of $36.00 issued to Visa ••4242", requires: "stripe" },
    ],
  },

  // 3 ── Returns: wrong grind → auto-resolve + exchange + label ──────────────
  {
    id: "wrong-grind",
    category: "Returns",
    title: "Wrong grind, needs an exchange",
    sampleQuery: "I ordered whole bean by mistake — I needed espresso grind. Can I swap it?",
    keywords: [
      "wrong grind",
      "whole bean",
      "espresso grind",
      "exchange",
      "swap",
      "return",
      "wrong item",
      "ordered the wrong",
      "by mistake",
      "ground wrong",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Absolutely, Priya — easy fix. I can see order **#1108** went out as **whole bean** Colombia Huila, and it's unopened and well within our 30-day exchange window[[1]][[2]].",
      },
      {
        type: "paragraph",
        text: "I've **created an exchange for the espresso grind** and **emailed you a prepaid return label**. I'm shipping the espresso bag out today so you don't have to wait for the original to come back[[3]].",
      },
      {
        type: "paragraph",
        text: "Just pop the whole-bean bag in any mailbox with the label when it's convenient. Enjoy the espresso!",
      },
    ],
    citations: ["d_order_1108", "d_hc_returns", "d_returns_exchange"],
    followUps: [
      "How long until the espresso bag arrives?",
      "Do I need to print the label myself?",
      "Can I keep the whole-bean bag instead of returning it?",
    ],
    confidence: 0.9,
    disposition: "auto-resolve",
    actions: [
      { kind: "exchange", label: "Exchange created for espresso grind", requires: "returns" },
      { kind: "return-label", label: "Prepaid return label emailed", requires: "returns" },
    ],
  },

  // 4 ── Subscriptions: pause → auto-resolve + pause + retention ─────────────
  {
    id: "pause-subscription",
    category: "Subscriptions",
    title: "Pause my subscription",
    sampleQuery: "I'm traveling for a while — can I pause my coffee subscription?",
    keywords: [
      "pause",
      "pause my subscription",
      "cancel subscription",
      "cancel my subscription",
      "skip",
      "hold my subscription",
      "stop my subscription",
      "traveling",
      "subscription",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Of course, Daniel — happy to help. Your **Single Origin monthly** subscription (SUB-318) is active and renews in 5 days[[1]], so we can pause it before that next charge[[2]].",
      },
      {
        type: "paragraph",
        text: "I've **paused it for 2 cycles** — your next delivery and charge will resume automatically in about two months, and you keep your member pricing the whole time[[3]]. Want me to make it 1 or 3 cycles instead? Just say the word.",
      },
      {
        type: "paragraph",
        text: "Safe travels — your coffee will be waiting when you're back. ☕",
      },
    ],
    citations: ["d_sub_daniel", "d_hc_subscription", "d_macro_retention"],
    followUps: [
      "Actually, can you make it a 3-cycle pause?",
      "Can I still order a one-off bag while it's paused?",
      "How do I restart it early?",
    ],
    confidence: 0.92,
    disposition: "auto-resolve",
    actions: [
      { kind: "subscription-pause", label: "Subscription paused for 2 cycles", requires: "shopify" },
    ],
  },

  // 5 ── Quality: stale/damaged → needs a human ─────────────────────────────
  {
    id: "stale-beans",
    category: "Quality",
    title: "Beans arrived stale / damaged",
    sampleQuery: "My beans arrived with a broken seal and they taste stale. I'm pretty disappointed.",
    keywords: [
      "stale",
      "damaged",
      "broken seal",
      "taste bad",
      "tastes off",
      "flat",
      "disappointed",
      "quality",
      "moldy",
      "old beans",
      "not fresh",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "I'm really sorry, Grace — that's not the first impression we wanted to make. I can see order **#1190** (2× Sumatra Dark) was delivered yesterday, and the roast date is only 9 days old, so a broken seal in transit is the likely culprit[[1]].",
      },
      {
        type: "paragraph",
        text: "Our freshness guarantee absolutely covers a free replacement here[[2]]. Because this is your first order and there's a damaged-in-transit element, I'm looping in a teammate to decide on the right gesture to make it right — we've added goodwill credit in similar cases[[3]].",
      },
      {
        type: "paragraph",
        text: "Renee will follow up shortly — you're in good hands, and we'll get fresh coffee to you fast.",
      },
    ],
    citations: ["d_order_1190", "d_hc_quality", "d_ticket_quality"],
    followUps: [
      "Approve a free replacement + $10 credit",
      "Send replacement only",
      "Ask Grace for a photo of the bag",
    ],
    confidence: 0.58,
    disposition: "needs-human",
    handoffReason:
      "A free replacement is clearly covered by the freshness guarantee, but this is Grace's first order and involves possible transit damage. Whether to add a goodwill credit is a judgment call the guarantee deliberately leaves to a teammate.",
    actions: [
      { kind: "none", label: "No actions taken yet — routed to a teammate for the goodwill call" },
    ],
  },
];

const SCENARIOS_BY_ID = new Map(SCENARIOS.map((s) => [s.id, s]));

export function getScenario(id: string): Scenario | undefined {
  return SCENARIOS_BY_ID.get(id);
}
