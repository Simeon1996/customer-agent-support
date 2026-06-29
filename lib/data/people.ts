import type { Person } from "./types";
import { isoAgo, weeks, days } from "../time";

// The fictional cast: Marigold Coffee Co. customers, the human teammates a
// conversation can be handed to, and Hazel (the AI agent). All invented.
export const PEOPLE: Person[] = [
  // ── Customers ────────────────────────────────────────────────────────────
  {
    id: "p_maya",
    name: "Maya Rourke",
    role: "Customer",
    initials: "MR",
    kind: "customer",
    color: "#c2683f",
    tier: "regular",
    lifetimeValue: 24800,
    memberSince: isoAgo(weeks(34)),
  },
  {
    id: "p_tom",
    name: "Tom Keller",
    role: "Customer",
    initials: "TK",
    kind: "customer",
    color: "#5b7c99",
    tier: "vip",
    lifetimeValue: 91200,
    memberSince: isoAgo(weeks(112)),
  },
  {
    id: "p_priya",
    name: "Priya Shah",
    role: "Customer",
    initials: "PS",
    kind: "customer",
    color: "#7a6cae",
    tier: "regular",
    lifetimeValue: 16350,
    memberSince: isoAgo(weeks(19)),
  },
  {
    id: "p_daniel",
    name: "Daniel Okafor",
    role: "Customer",
    initials: "DO",
    kind: "customer",
    color: "#3f8f7d",
    tier: "vip",
    lifetimeValue: 58700,
    memberSince: isoAgo(weeks(78)),
  },
  {
    id: "p_grace",
    name: "Grace Lin",
    role: "Customer",
    initials: "GL",
    kind: "customer",
    color: "#b14a6b",
    tier: "new",
    lifetimeValue: 4200,
    memberSince: isoAgo(weeks(2)),
  },
  {
    id: "p_noah",
    name: "Noah Bennett",
    role: "Customer",
    initials: "NB",
    kind: "customer",
    color: "#8a7d3f",
    tier: "regular",
    lifetimeValue: 13900,
    memberSince: isoAgo(weeks(26)),
  },
  {
    id: "p_sofia",
    name: "Sofia Marin",
    role: "Customer",
    initials: "SM",
    kind: "customer",
    color: "#b06a3a",
    tier: "regular",
    lifetimeValue: 20100,
    memberSince: isoAgo(weeks(41)),
  },
  {
    id: "p_ahmed",
    name: "Ahmed Farouk",
    role: "Customer",
    initials: "AF",
    kind: "customer",
    color: "#4a7c8c",
    tier: "new",
    lifetimeValue: 3600,
    memberSince: isoAgo(days(9)),
  },

  // ── Teammates (handoff targets) ──────────────────────────────────────────
  {
    id: "t_renee",
    name: "Renee Castillo",
    role: "Senior Support Lead",
    initials: "RC",
    kind: "teammate",
    color: "#c75b44",
  },
  {
    id: "t_marcus",
    name: "Marcus Webb",
    role: "Support Specialist",
    initials: "MW",
    kind: "teammate",
    color: "#5f8b6a",
  },

  // ── The AI agent ─────────────────────────────────────────────────────────
  {
    id: "agent_hazel",
    name: "Hazel",
    role: "AI Support Agent",
    initials: "HZ",
    kind: "agent",
    color: "#e2725b",
  },

  // ── The operator viewing the desk ────────────────────────────────────────
  {
    id: "u_avery",
    name: "Avery Quinn",
    role: "Support Lead",
    initials: "AQ",
    kind: "teammate",
    color: "#2b2622",
  },
];

const PEOPLE_BY_ID = new Map(PEOPLE.map((p) => [p.id, p]));

export function getPerson(id: string): Person {
  const found = PEOPLE_BY_ID.get(id);
  if (!found) throw new Error(`Unknown person: ${id}`);
  return found;
}

/** The human operator overseeing Hazel (top bar + activity attribution). */
export const CURRENT_USER = getPerson("u_avery");

/** The AI agent identity (thread attribution). */
export const HAZEL = getPerson("agent_hazel");

/** Humans a conversation can be handed off to. */
export const TEAMMATES = PEOPLE.filter((p) => p.kind === "teammate" && p.id !== CURRENT_USER.id);
