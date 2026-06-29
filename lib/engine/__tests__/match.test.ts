import { describe, it, expect } from "vitest";
import { matchScenario, buildFallback } from "../match";
import type { SourceType } from "../../data/types";

const ALL: SourceType[] = ["helpcenter", "shopify", "stripe", "returns", "macros", "tickets"];

describe("matchScenario", () => {
  it("matches the shipping scenario from a 'where is my order' message", () => {
    const m = matchScenario("Hey, where is my order? It still hasn't arrived.");
    expect(m.confident).toBe(true);
    expect(m.scenario.id).toBe("shipping-delay");
  });

  it("matches the duplicate-charge scenario", () => {
    const m = matchScenario("I think you charged me twice for one order");
    expect(m.confident).toBe(true);
    expect(m.scenario.id).toBe("duplicate-charge");
  });

  it("matches the exchange scenario", () => {
    const m = matchScenario("I ordered whole bean by mistake, can I swap for espresso grind?");
    expect(m.confident).toBe(true);
    expect(m.scenario.id).toBe("wrong-grind");
  });

  it("matches the subscription pause scenario", () => {
    const m = matchScenario("Can I pause my subscription while I'm traveling?");
    expect(m.confident).toBe(true);
    expect(m.scenario.id).toBe("pause-subscription");
  });

  it("matches the quality scenario", () => {
    const m = matchScenario("My beans arrived stale and the seal was broken");
    expect(m.confident).toBe(true);
    expect(m.scenario.id).toBe("stale-beans");
  });

  it("is not confident for an unrelated message", () => {
    const m = matchScenario("Do you have a physical store I can visit downtown?");
    expect(m.confident).toBe(false);
  });
});

describe("buildFallback", () => {
  it("cites related documents for an off-script but answerable message", () => {
    const s = buildFallback("how should I store my coffee to keep it fresh", ALL);
    expect(s.citations.length).toBeGreaterThan(0);
    expect(s.citations).toContain("d_hc_storage");
  });

  it("routes to a human when nothing matches", () => {
    const s = buildFallback("zxcvbnm qwerty nonsense token", ALL);
    expect(s.citations).toHaveLength(0);
    expect(s.disposition).toBe("needs-human");
  });

  it("routes to a human and explains when every source is disabled", () => {
    const s = buildFallback("how should I store my coffee", []);
    expect(s.citations).toHaveLength(0);
    expect(s.disposition).toBe("needs-human");
    expect(s.handoffReason).toMatch(/disabled/i);
  });

  it("keeps fallback confidence below the scripted ceiling", () => {
    const s = buildFallback("store coffee fresh grind brew", ALL);
    expect(s.confidence).toBeLessThanOrEqual(0.82);
  });
});
