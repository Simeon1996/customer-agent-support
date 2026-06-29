import type { Source, SourceType } from "./types";
import { isoAgo, minutes, hours } from "../time";

// The six systems Hazel reads and cites. `lastSync` is computed relative to now
// so the Connections page always reads as freshly synced.
export const SOURCES: Source[] = [
  {
    id: "helpcenter",
    type: "helpcenter",
    name: "Help Center",
    unit: "articles",
    brandColor: "#e2725b",
    status: "connected",
    lastSync: isoAgo(minutes(4)),
    docCount: 84,
  },
  {
    id: "shopify",
    type: "shopify",
    name: "Shopify",
    unit: "orders",
    brandColor: "#95bf47",
    status: "connected",
    lastSync: isoAgo(minutes(1)),
    docCount: 28941,
  },
  {
    id: "stripe",
    type: "stripe",
    name: "Stripe",
    unit: "charges",
    brandColor: "#635bff",
    status: "connected",
    lastSync: isoAgo(minutes(2)),
    docCount: 41207,
  },
  {
    id: "returns",
    type: "returns",
    name: "Returns",
    unit: "RMAs",
    brandColor: "#2f9e8f",
    status: "connected",
    lastSync: isoAgo(minutes(7)),
    docCount: 1633,
  },
  {
    id: "macros",
    type: "macros",
    name: "Macros",
    unit: "snippets",
    brandColor: "#d98a2b",
    status: "connected",
    lastSync: isoAgo(hours(3)),
    docCount: 57,
  },
  {
    id: "tickets",
    type: "tickets",
    name: "Past Tickets",
    unit: "tickets",
    brandColor: "#b1654a",
    status: "connected",
    lastSync: isoAgo(minutes(5)),
    docCount: 19284,
  },
];

const SOURCES_BY_ID = new Map(SOURCES.map((s) => [s.id, s]));

export function getSource(id: SourceType): Source {
  const found = SOURCES_BY_ID.get(id);
  if (!found) throw new Error(`Unknown source: ${id}`);
  return found;
}

/** Display label for a source type (used where the full Source isn't loaded). */
export const SOURCE_LABEL: Record<SourceType, string> = {
  helpcenter: "Help Center",
  shopify: "Shopify",
  stripe: "Stripe",
  returns: "Returns",
  macros: "Macros",
  tickets: "Past Tickets",
};

export const SOURCE_BRAND: Record<SourceType, string> = {
  helpcenter: "#e2725b",
  shopify: "#95bf47",
  stripe: "#635bff",
  returns: "#2f9e8f",
  macros: "#d98a2b",
  tickets: "#b1654a",
};
