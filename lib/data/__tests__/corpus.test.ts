import { describe, it, expect } from "vitest";
import { SCENARIOS } from "../scenarios";
import { DOCUMENTS, getDocument } from "../documents";
import { PEOPLE, getPerson } from "../people";
import { CONVERSATIONS } from "../conversations";
import { SEED_ACTIVITY } from "../activity";
import { SOURCES } from "../sources";
import type { SourceType } from "../types";

const SOURCE_TYPES = new Set<SourceType>(SOURCES.map((s) => s.type));

describe("corpus integrity", () => {
  it("every document author exists", () => {
    for (const doc of DOCUMENTS) {
      expect(() => getPerson(doc.authorId)).not.toThrow();
    }
  });

  it("every document belongs to a real source type", () => {
    for (const doc of DOCUMENTS) {
      expect(SOURCE_TYPES.has(doc.sourceType)).toBe(true);
    }
  });

  it("every scenario citation resolves to a real document", () => {
    for (const scenario of SCENARIOS) {
      for (const docId of scenario.citations) {
        expect(getDocument(docId), `${scenario.id} → ${docId}`).toBeDefined();
      }
    }
  });

  it("every scenario's [[n]] markers stay within its citation range", () => {
    for (const scenario of SCENARIOS) {
      const text = JSON.stringify(scenario.blocks);
      const markers = [...text.matchAll(/\[\[(\d+)\]\]/g)].map((m) => Number(m[1]));
      for (const n of markers) {
        expect(n, `${scenario.id} marker [[${n}]]`).toBeGreaterThanOrEqual(1);
        expect(n, `${scenario.id} marker [[${n}]]`).toBeLessThanOrEqual(scenario.citations.length);
      }
    }
  });

  it("needs-human scenarios carry a handoff reason", () => {
    for (const scenario of SCENARIOS) {
      if (scenario.disposition === "needs-human") {
        expect(scenario.handoffReason, scenario.id).toBeTruthy();
      }
    }
  });

  it("every action that requires a source names a real source type", () => {
    for (const scenario of SCENARIOS) {
      for (const action of scenario.actions) {
        if (action.requires) {
          expect(SOURCE_TYPES.has(action.requires)).toBe(true);
        }
      }
    }
  });

  it("every conversation maps to a real scenario and customer", () => {
    const scenarioIds = new Set(SCENARIOS.map((s) => s.id));
    for (const convo of CONVERSATIONS) {
      expect(scenarioIds.has(convo.scenarioId), convo.id).toBe(true);
      expect(() => getPerson(convo.customerId)).not.toThrow();
      expect(convo.messages.length).toBeGreaterThan(0);
    }
  });

  it("every conversation order reference resolves when present", () => {
    for (const convo of CONVERSATIONS) {
      if (convo.orderId) {
        expect(getDocument(convo.orderId), convo.id).toBeDefined();
      }
    }
  });

  it("every activity item references a real customer", () => {
    for (const item of SEED_ACTIVITY) {
      expect(() => getPerson(item.customerId)).not.toThrow();
    }
  });

  it("customers have tiers and lifetime values", () => {
    const customers = PEOPLE.filter((p) => p.kind === "customer");
    expect(customers.length).toBeGreaterThan(0);
    for (const c of customers) {
      expect(c.tier).toBeDefined();
      expect(typeof c.lifetimeValue).toBe("number");
    }
  });
});
