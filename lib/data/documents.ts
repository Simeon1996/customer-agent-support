import type { Document } from "./types";
import { isoAgo, minutes, hours, days, weeks } from "../time";

// The citable corpus Hazel draws on. Help-center articles, live order and charge
// records, returns runbooks, reply macros, and resolved past tickets — all
// fictional but cross-consistent so scenarios and the fallback search both have
// believable material to cite.
export const DOCUMENTS: Document[] = [
  // ── Help Center: policies & articles ──────────────────────────────────────
  {
    id: "d_hc_shipping",
    sourceType: "helpcenter",
    kind: "policy",
    title: "Shipping times & carriers",
    snippet:
      "Standard orders ship within 1 business day and arrive in 3–5 business days via USPS or UPS.",
    body: "Orders placed before 11am PT ship the same business day; otherwise the next business day. Standard delivery is 3–5 business days. Tracking is emailed the moment a label is created. Delays of 1–2 days can occur during peak roasting weeks — if an order is more than 2 business days past its window, offer a reship or refund.",
    authorId: "t_renee",
    timestamp: isoAgo(weeks(6)),
    url: "https://help.marigold.coffee/articles/shipping-times",
    location: "Shipping & Delivery",
    badge: "v4 · current",
  },
  {
    id: "d_hc_tracking",
    sourceType: "helpcenter",
    kind: "article",
    title: "Where is my order?",
    snippet:
      "How to read tracking status and what to do when a package looks stuck.",
    body: "Customers can track any order from the link in their confirmation email. If tracking hasn't moved in 48 hours the carrier has usually just not scanned it yet. Reassure the customer, share the live tracking link, and only open a carrier trace after 5 business days of no movement.",
    authorId: "t_marcus",
    timestamp: isoAgo(weeks(9)),
    url: "https://help.marigold.coffee/articles/where-is-my-order",
    location: "Shipping & Delivery",
    badge: "v2 · current",
  },
  {
    id: "d_hc_billing",
    sourceType: "helpcenter",
    kind: "policy",
    title: "Duplicate charges & refunds",
    snippet:
      "How to identify a duplicate authorization and issue a refund that clears in 5–7 days.",
    body: "A pending duplicate is usually a failed-then-retried authorization that drops off in 3–5 days on its own. A settled duplicate (two captured charges for one order) should be refunded immediately from Stripe. Refunds post back to the original card in 5–7 business days. Always confirm the order shipped only once before refunding.",
    authorId: "t_renee",
    timestamp: isoAgo(weeks(4)),
    url: "https://help.marigold.coffee/articles/duplicate-charges",
    location: "Billing FAQ",
    badge: "v3 · current",
  },
  {
    id: "d_hc_returns",
    sourceType: "helpcenter",
    kind: "policy",
    title: "Returns & exchanges policy",
    snippet:
      "Unopened coffee can be exchanged within 30 days; we cover the return label for our mistakes.",
    body: "We accept exchanges on unopened bags within 30 days of delivery. If the grind or roast was our error, we cover the return shipping and send the replacement immediately — no need to wait for the original to arrive. For customer-preference exchanges, email a prepaid label and ship the replacement once the original is scanned by the carrier.",
    authorId: "t_renee",
    timestamp: isoAgo(weeks(5)),
    url: "https://help.marigold.coffee/articles/returns-exchanges",
    location: "Returns & Exchanges",
    badge: "v5 · current",
  },
  {
    id: "d_hc_subscription",
    sourceType: "helpcenter",
    kind: "policy",
    title: "Manage your subscription",
    snippet:
      "Members can pause, skip, reschedule, or cancel anytime before the next renewal.",
    body: "Subscriptions can be paused for 1–3 cycles, skipped a single delivery, or cancelled outright with no fee. Changes made before the renewal date take effect on the next cycle. When a member wants to cancel, offer a pause or a one-time discount first — pausing retains roughly 60% of would-be cancellations.",
    authorId: "t_marcus",
    timestamp: isoAgo(weeks(3)),
    url: "https://help.marigold.coffee/articles/manage-subscription",
    location: "Subscriptions",
    badge: "v6 · current",
  },
  {
    id: "d_hc_quality",
    sourceType: "helpcenter",
    kind: "policy",
    title: "Freshness & quality guarantee",
    snippet:
      "Every bag is roast-dated. If coffee arrives stale or damaged we make it right.",
    body: "We roast to order and stamp every bag with a roast date. If a customer reports stale, damaged, or off-tasting coffee, we replace it free. Goodwill gestures beyond a straight replacement (store credit, a complimentary bag) are judgment calls and should be made by a human teammate, not issued automatically.",
    authorId: "t_renee",
    timestamp: isoAgo(weeks(7)),
    url: "https://help.marigold.coffee/articles/freshness-guarantee",
    location: "Quality",
    badge: "v3 · current",
  },
  {
    id: "d_hc_grind",
    sourceType: "helpcenter",
    kind: "article",
    title: "Which grind should I choose?",
    snippet:
      "A quick guide matching grind size to brew method, from espresso to French press.",
    body: "Whole bean keeps longest and is best if you own a grinder. Otherwise: fine for espresso, medium for drip and pour-over, coarse for French press and cold brew. When a customer orders the wrong grind, an exchange is the fastest fix.",
    authorId: "t_marcus",
    timestamp: isoAgo(weeks(12)),
    url: "https://help.marigold.coffee/articles/grind-guide",
    location: "Brewing",
    badge: "v2 · current",
  },
  {
    id: "d_hc_storage",
    sourceType: "helpcenter",
    kind: "article",
    title: "Keeping your coffee fresh",
    snippet:
      "Store beans airtight, away from light and heat — never the freezer door.",
    body: "Coffee is best within 3–4 weeks of its roast date. Keep it in an airtight container away from sunlight, moisture, and heat. Avoid repeatedly opening a freezer bag — condensation dulls the flavor faster than the counter does.",
    authorId: "t_marcus",
    timestamp: isoAgo(weeks(15)),
    url: "https://help.marigold.coffee/articles/storing-coffee",
    location: "Brewing",
    badge: "v1 · current",
  },
  {
    id: "d_hc_account",
    sourceType: "helpcenter",
    kind: "article",
    title: "Reset your password & account access",
    snippet:
      "Send a reset link, update an email on file, or merge duplicate accounts.",
    body: "Customers reset their password from the login page via the reset-link email. To change the email on an account, verify the customer first, then update it in Shopify. Duplicate accounts (guest + registered) can be merged so order history stays in one place.",
    authorId: "t_marcus",
    timestamp: isoAgo(weeks(10)),
    url: "https://help.marigold.coffee/articles/account-access",
    location: "Account",
    badge: "v2 · current",
  },

  // ── Shopify: order & subscription records ─────────────────────────────────
  {
    id: "d_order_1043",
    sourceType: "shopify",
    kind: "order",
    title: "Order #1043 — Ethiopia Guji, 12oz whole bean",
    snippet:
      "Placed 4 days ago · shipped 2 days ago · USPS 9400… · out for delivery today.",
    body: "Order #1043 for Maya Rourke. 1× Ethiopia Guji 12oz (whole bean), $19.00 + $4.00 shipping. Status: fulfilled. Carrier: USPS Priority, tracking 9400 1000 0000 1043 77. Last scan: 'Out for delivery, Portland OR' this morning. Estimated delivery: today by 8pm.",
    authorId: "p_maya",
    timestamp: isoAgo(days(2)),
    url: "https://marigold.myshopify.com/admin/orders/1043",
    location: "#1043",
    badge: "Out for delivery",
  },
  {
    id: "d_order_2087",
    sourceType: "shopify",
    kind: "order",
    title: "Order #2087 — Subscriber's Choice, 2× 12oz",
    snippet:
      "Placed 6 days ago · delivered 2 days ago · paid once, charged twice.",
    body: "Order #2087 for Tom Keller. 2× Subscriber's Choice 12oz, $36.00 + free shipping. Status: fulfilled and delivered. Payment: one order total of $36.00 — but Stripe shows two captured charges against this order (see ch_3Nf2dup).",
    authorId: "p_tom",
    timestamp: isoAgo(days(6)),
    url: "https://marigold.myshopify.com/admin/orders/2087",
    location: "#2087",
    badge: "Delivered",
  },
  {
    id: "d_order_1108",
    sourceType: "shopify",
    kind: "order",
    title: "Order #1108 — Colombia Huila, 12oz whole bean",
    snippet:
      "Delivered 3 days ago · customer wanted espresso grind, received whole bean.",
    body: "Order #1108 for Priya Shah. 1× Colombia Huila 12oz, grind: whole bean, $18.00. Status: delivered. Customer intended to order espresso grind. Bag is unopened and within the 30-day exchange window.",
    authorId: "p_priya",
    timestamp: isoAgo(days(3)),
    url: "https://marigold.myshopify.com/admin/orders/1108",
    location: "#1108",
    badge: "Delivered",
  },
  {
    id: "d_sub_daniel",
    sourceType: "shopify",
    kind: "order",
    title: "Subscription SUB-318 — Single Origin, monthly",
    snippet:
      "Active · 14 deliveries · next renewal in 5 days · $22.00/mo.",
    body: "Subscription SUB-318 for Daniel Okafor. Single Origin 12oz, monthly cadence, $22.00. Status: active, 14 deliveries to date, excellent payment history. Next renewal charges in 5 days. Eligible to pause 1–3 cycles or skip the next delivery.",
    authorId: "p_daniel",
    timestamp: isoAgo(weeks(2)),
    url: "https://marigold.myshopify.com/admin/subscriptions/318",
    location: "SUB-318",
    badge: "Active",
  },
  {
    id: "d_order_1190",
    sourceType: "shopify",
    kind: "order",
    title: "Order #1190 — Sumatra Dark, 2× 12oz",
    snippet:
      "Delivered 1 day ago · customer reports beans taste stale / bag seal broken.",
    body: "Order #1190 for Grace Lin. 2× Sumatra Dark 12oz, $38.00. Status: delivered yesterday. Customer reports one bag arrived with a broken seal and both taste flat. Roast date on bags: 9 days ago — within freshness window, so transit/handling is the likely cause.",
    authorId: "p_grace",
    timestamp: isoAgo(days(1)),
    url: "https://marigold.myshopify.com/admin/orders/1190",
    location: "#1190",
    badge: "Delivered",
  },
  {
    id: "d_order_1175",
    sourceType: "shopify",
    kind: "order",
    title: "Order #1175 — Holiday Blend gift box",
    snippet: "Gift order · shipped to a different address · delivered on time.",
    body: "Order #1175 for Sofia Marin. 1× Holiday Blend gift box, $42.00, shipped to a gift recipient with a printed note. Status: delivered. No issues reported.",
    authorId: "p_sofia",
    timestamp: isoAgo(weeks(1)),
    url: "https://marigold.myshopify.com/admin/orders/1175",
    location: "#1175",
    badge: "Delivered",
  },

  // ── Stripe: charge records ────────────────────────────────────────────────
  {
    id: "d_charge_dup",
    sourceType: "stripe",
    kind: "charge",
    title: "Two captured charges on order #2087",
    snippet:
      "ch_3Nf2dup — $36.00 captured twice, 90 seconds apart, same card ••4242.",
    body: "Order #2087 has two settled charges: ch_3Nf2a1 at 9:14:02 and ch_3Nf2dup at 9:15:31, both $36.00 on Visa ••4242. The first authorization timed out on the client, the customer retried, and both ultimately captured. Order shipped once. The second charge is a true duplicate and is safe to refund.",
    authorId: "p_tom",
    timestamp: isoAgo(days(6)),
    url: "https://dashboard.stripe.com/payments/ch_3Nf2dup",
    location: "ch_3Nf2dup",
    badge: "Duplicate",
  },
  {
    id: "d_charge_sub",
    sourceType: "stripe",
    kind: "charge",
    title: "Recurring charge — SUB-318",
    snippet: "$22.00 monthly, 14 successful charges, no failures or disputes.",
    body: "Stripe customer for Daniel Okafor: subscription SUB-318, $22.00/mo recurring on Visa ••8801. 14 consecutive successful charges, zero failures, zero disputes. Next scheduled charge in 5 days unless the subscription is paused first.",
    authorId: "p_daniel",
    timestamp: isoAgo(weeks(4)),
    url: "https://dashboard.stripe.com/subscriptions/sub_318",
    location: "sub_318",
    badge: "Active",
  },

  // ── Returns: RMAs & runbooks ──────────────────────────────────────────────
  {
    id: "d_returns_exchange",
    sourceType: "returns",
    kind: "article",
    title: "Exchange runbook — wrong grind / roast",
    snippet:
      "Create the exchange, email a prepaid label, and ship the corrected bag right away.",
    body: "For a wrong-grind exchange on an unopened bag: create an RMA, email the customer a prepaid return label, and ship the corrected grind immediately rather than waiting for the original. Mark the returned bag as donation/discard on arrival — we don't restock opened or returned food items.",
    authorId: "t_marcus",
    timestamp: isoAgo(weeks(8)),
    url: "https://returns.marigold.coffee/runbooks/grind-exchange",
    location: "Runbook",
    badge: "current",
  },
  {
    id: "d_returns_rma_228",
    sourceType: "returns",
    kind: "article",
    title: "RMA-228 — prior grind exchange (resolved)",
    snippet:
      "Similar case: whole bean → espresso swap, label emailed, replacement shipped same day.",
    body: "RMA-228: a customer received whole bean instead of espresso grind. We emailed a prepaid label and shipped the espresso bag the same day. Customer satisfied, no refund needed. Use as the template for order #1108.",
    authorId: "t_marcus",
    timestamp: isoAgo(weeks(3)),
    url: "https://returns.marigold.coffee/rma/228",
    location: "RMA-228",
    badge: "Resolved",
  },

  // ── Macros: reusable reply snippets ───────────────────────────────────────
  {
    id: "d_macro_shipping",
    sourceType: "macros",
    kind: "macro",
    title: "Macro — shipping reassurance + tracking",
    snippet:
      "Friendly note confirming the order shipped, with the live tracking link.",
    body: "“Hi {first_name} — good news, your order is already on the way! It shipped on {ship_date} and is currently {carrier_status}. You can follow it live here: {tracking_link}. It should reach you by {eta}. ☕”",
    authorId: "t_renee",
    timestamp: isoAgo(weeks(11)),
    url: "https://help.marigold.coffee/macros/shipping-reassurance",
    location: "Macros",
    badge: "Shipping",
  },
  {
    id: "d_macro_retention",
    sourceType: "macros",
    kind: "macro",
    title: "Macro — subscription pause offer",
    snippet:
      "Offer a pause or skip before processing a cancellation.",
    body: "“Totally understand, {first_name}. Before you go — would pausing for a cycle or two work better than cancelling? You'll keep your member pricing and can restart anytime. Want me to pause it until {resume_date} instead?”",
    authorId: "t_renee",
    timestamp: isoAgo(weeks(6)),
    url: "https://help.marigold.coffee/macros/retention-pause",
    location: "Macros",
    badge: "Retention",
  },
  {
    id: "d_macro_apology",
    sourceType: "macros",
    kind: "macro",
    title: "Macro — quality apology + replacement",
    snippet:
      "Warm apology for a quality issue, sets up a free replacement.",
    body: "“I'm so sorry your coffee didn't arrive in the shape it should have, {first_name} — that's not the Marigold experience we want for you. I'd love to get a fresh bag out to you right away.” (Any credit beyond the replacement should be set by a teammate.)",
    authorId: "t_renee",
    timestamp: isoAgo(weeks(5)),
    url: "https://help.marigold.coffee/macros/quality-apology",
    location: "Macros",
    badge: "Quality",
  },

  // ── Past Tickets: resolved precedent ──────────────────────────────────────
  {
    id: "d_ticket_quality",
    sourceType: "tickets",
    kind: "ticket",
    title: "Ticket #8842 — stale beans, goodwill credit",
    snippet:
      "Human teammate replaced the order and added a $10 credit as a goodwill gesture.",
    body: "Ticket #8842: customer reported flat-tasting beans on arrival. Marcus shipped a free replacement and, given it was the customer's second issue, added a $10 store credit. Note: the credit was a judgment call made by a teammate, consistent with the freshness guarantee leaving goodwill to humans.",
    authorId: "t_marcus",
    timestamp: isoAgo(weeks(4)),
    url: "https://help.marigold.coffee/tickets/8842",
    location: "#8842",
    badge: "Resolved",
  },
  {
    id: "d_ticket_dup_charge",
    sourceType: "tickets",
    kind: "ticket",
    title: "Ticket #9001 — duplicate charge refunded",
    snippet:
      "Confirmed one shipment, refunded the duplicate, customer happy.",
    body: "Ticket #9001: customer saw two charges for one order. Verified a single fulfillment, refunded the duplicate in Stripe, and explained the 5–7 day posting window. Resolved in one reply. Good precedent for order #2087.",
    authorId: "t_renee",
    timestamp: isoAgo(weeks(2)),
    url: "https://help.marigold.coffee/tickets/9001",
    location: "#9001",
    badge: "Resolved",
  },
  {
    id: "d_ticket_delay",
    sourceType: "tickets",
    kind: "ticket",
    title: "Ticket #8790 — 'where is my order' during peak week",
    snippet:
      "Tracking hadn't scanned; reassured customer, package arrived next day.",
    body: "Ticket #8790: order looked stuck during a peak roasting week. Confirmed the label was created and shared the tracking link; the carrier simply hadn't scanned it. Package arrived the next day. No refund or reship needed.",
    authorId: "t_marcus",
    timestamp: isoAgo(weeks(7)),
    url: "https://help.marigold.coffee/tickets/8790",
    location: "#8790",
    badge: "Resolved",
  },
];

const DOCS_BY_ID = new Map(DOCUMENTS.map((d) => [d.id, d]));

/** Returns the document, or undefined when an id doesn't resolve. */
export function getDocument(id: string): Document | undefined {
  return DOCS_BY_ID.get(id);
}
