import type { ActivityItem } from "./types";
import { isoAgo, minutes, hours } from "../time";

// Seed resolution feed powering the Insights page. A believable recent history
// of what Hazel resolved on its own and what it routed to a human.
export const SEED_ACTIVITY: ActivityItem[] = [
  {
    id: "act_1",
    customerId: "p_noah",
    subject: "Tracking hadn't moved — reassured & confirmed in transit",
    outcome: "resolved",
    timestamp: isoAgo(minutes(18)),
    sourceTypes: ["shopify", "helpcenter"],
    resolvedBy: "hazel",
  },
  {
    id: "act_2",
    customerId: "p_sofia",
    subject: "Wrong roast in gift box — exchange created",
    outcome: "resolved",
    timestamp: isoAgo(minutes(52)),
    sourceTypes: ["shopify", "returns", "helpcenter"],
    resolvedBy: "hazel",
  },
  {
    id: "act_3",
    customerId: "p_ahmed",
    subject: "Repeat quality complaint — routed for goodwill call",
    outcome: "escalated",
    timestamp: isoAgo(hours(2)),
    sourceTypes: ["shopify", "helpcenter", "tickets"],
    resolvedBy: "human",
  },
  {
    id: "act_4",
    customerId: "p_tom",
    subject: "Duplicate charge refunded",
    outcome: "resolved",
    timestamp: isoAgo(hours(3)),
    sourceTypes: ["stripe", "shopify", "helpcenter"],
    resolvedBy: "hazel",
  },
  {
    id: "act_5",
    customerId: "p_priya",
    subject: "Password reset link sent",
    outcome: "resolved",
    timestamp: isoAgo(hours(4)),
    sourceTypes: ["helpcenter"],
    resolvedBy: "hazel",
  },
  {
    id: "act_6",
    customerId: "p_daniel",
    subject: "Subscription skipped one delivery",
    outcome: "resolved",
    timestamp: isoAgo(hours(5)),
    sourceTypes: ["shopify", "helpcenter"],
    resolvedBy: "hazel",
  },
  {
    id: "act_7",
    customerId: "p_maya",
    subject: "Added a bag to an unshipped order",
    outcome: "resolved",
    timestamp: isoAgo(hours(6)),
    sourceTypes: ["shopify"],
    resolvedBy: "hazel",
  },
  {
    id: "act_8",
    customerId: "p_grace",
    subject: "Refund dispute — escalated to billing lead",
    outcome: "escalated",
    timestamp: isoAgo(hours(8)),
    sourceTypes: ["stripe", "tickets"],
    resolvedBy: "human",
  },
];
