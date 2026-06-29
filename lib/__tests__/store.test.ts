import { describe, it, expect, beforeEach } from "vitest";
import { useAppStore } from "../store";
import type { CitationView } from "../engine/stream";

function reset() {
  // Re-create the initial state by reading a fresh store snapshot per test.
  useAppStore.setState(useAppStore.getInitialState(), true);
}

const citation: CitationView = {
  index: 1,
  documentId: "d_order_1043",
  sourceType: "shopify",
  kind: "order",
  title: "Order #1043",
  snippet: "x",
  body: "x",
  author: "Maya Rourke",
  authorId: "p_maya",
  timestamp: new Date().toISOString(),
  relative: "just now",
  url: "#",
};

describe("store — reply lifecycle", () => {
  beforeEach(reset);

  it("seeds the inbox with conversations and sources", () => {
    const s = useAppStore.getState();
    expect(s.conversations.length).toBeGreaterThan(0);
    expect(s.sources.length).toBe(6);
  });

  it("accumulates a draft through the streaming lifecycle", () => {
    const s = useAppStore.getState();
    s.startReading("conv_maya", ["shopify"], "Shipping");
    s.appendToken("conv_maya", "Hi ");
    s.appendToken("conv_maya", "Maya");
    s.setCitations("conv_maya", [citation]);
    s.setDisposition("conv_maya", "auto-resolve", 0.96);
    s.finishReply("conv_maya");

    const c = useAppStore.getState().getConversation("conv_maya")!;
    expect(c.reply.draft).toBe("Hi Maya");
    expect(c.reply.status).toBe("done");
    expect(c.reply.disposition).toBe("auto-resolve");
    expect(c.reply.citations).toHaveLength(1);
  });
});

describe("store — operator actions", () => {
  beforeEach(reset);

  it("send commits the draft as a message, resolves, and logs activity", () => {
    const s = useAppStore.getState();
    const before = s.activity.length;
    s.appendToken("conv_maya", "Your order is on the way[[1]]");
    s.send("conv_maya");

    const c = useAppStore.getState().getConversation("conv_maya")!;
    expect(c.status).toBe("resolved");
    const last = c.messages[c.messages.length - 1];
    expect(last.from).toBe("hazel");
    expect(last.text).not.toContain("[[1]]");
    expect(useAppStore.getState().activity.length).toBe(before + 1);
  });

  it("handoff escalates and appends a routing note", () => {
    const s = useAppStore.getState();
    s.handoff("conv_grace", "t_renee");

    const c = useAppStore.getState().getConversation("conv_grace")!;
    expect(c.status).toBe("escalated");
    expect(c.messages[c.messages.length - 1].text).toMatch(/Renee/);
  });

  it("sendCustomerMessage appends and resets the draft for a new reply", () => {
    const s = useAppStore.getState();
    s.appendToken("conv_maya", "first draft");
    s.finishReply("conv_maya");
    s.sendCustomerMessage("conv_maya", "Actually, can you change the address?");

    const c = useAppStore.getState().getConversation("conv_maya")!;
    expect(c.status).toBe("open");
    expect(c.reply.draft).toBe("");
    expect(c.reply.status).toBe("idle");
    expect(c.messages[c.messages.length - 1].from).toBe("customer");
  });
});

describe("store — sources", () => {
  beforeEach(reset);

  it("toggles a source off and back on", () => {
    const s = useAppStore.getState();
    expect(s.enabledSourceTypes()).toContain("stripe");
    s.toggleSource("stripe");
    expect(useAppStore.getState().enabledSourceTypes()).not.toContain("stripe");
    useAppStore.getState().toggleSource("stripe");
    expect(useAppStore.getState().enabledSourceTypes()).toContain("stripe");
  });
});
