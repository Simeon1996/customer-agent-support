import { describe, it, expect } from "vitest";
import { resolveReply } from "../reply";
import type { SourceType } from "../../data/types";

const ALL: SourceType[] = ["helpcenter", "shopify", "stripe", "returns", "macros", "tickets"];

describe("resolveReply — scripted scenarios", () => {
  it("resolves the shipping scenario with citations and an auto-resolve disposition", () => {
    const r = resolveReply("where is my order, it hasn't arrived", ALL);
    expect(r.scenarioId).toBe("shipping-delay");
    expect(r.disposition).toBe("auto-resolve");
    expect(r.citations.length).toBeGreaterThan(0);
    expect(r.markdown).toContain("[[1]]");
    expect(r.confidence).toBeGreaterThan(0.9);
  });

  it("includes a refund action for the duplicate-charge scenario", () => {
    const r = resolveReply("I was charged twice", ALL);
    expect(r.actions.some((a) => a.kind === "refund")).toBe(true);
  });

  it("routes the quality scenario to a human", () => {
    const r = resolveReply("my beans arrived stale with a broken seal", ALL);
    expect(r.disposition).toBe("needs-human");
    expect(r.handoffReason).toBeTruthy();
  });
});

describe("resolveReply — citation numbering", () => {
  it("renumbers markers contiguously starting at 1", () => {
    const r = resolveReply("I was charged twice", ALL);
    r.citations.forEach((c, i) => expect(c.index).toBe(i + 1));
    const markers = [...r.markdown.matchAll(/\[\[(\d+)\]\]/g)].map((m) => Number(m[1]));
    markers.forEach((n) => expect(n).toBeLessThanOrEqual(r.citations.length));
  });

  it("drops citations whose source is disabled and renumbers the rest", () => {
    const withStripe = resolveReply("I was charged twice", ALL);
    const noStripe = resolveReply(
      "I was charged twice",
      ALL.filter((s) => s !== "stripe"),
    );
    expect(noStripe.citations.length).toBeLessThan(withStripe.citations.length);
    expect(noStripe.citations.some((c) => c.sourceType === "stripe")).toBe(false);
    noStripe.citations.forEach((c, i) => expect(c.index).toBe(i + 1));
  });
});

describe("resolveReply — actions gated by sources", () => {
  it("drops the refund and routes to a human when Stripe is disconnected", () => {
    const r = resolveReply("I was charged twice", ALL.filter((s) => s !== "stripe"));
    expect(r.actions.some((a) => a.kind === "refund")).toBe(false);
    expect(r.disposition).toBe("needs-human");
    expect(r.handoffReason).toMatch(/stripe/i);
  });

  it("keeps the refund when Stripe is connected", () => {
    const r = resolveReply("I was charged twice", ALL);
    expect(r.actions.some((a) => a.kind === "refund")).toBe(true);
    expect(r.disposition).toBe("auto-resolve");
  });

  it("routes to a human when every relied-on source is disabled", () => {
    const r = resolveReply("where is my order", ["macros", "tickets"]);
    expect(r.citations).toHaveLength(0);
    expect(r.disposition).toBe("needs-human");
  });
});
