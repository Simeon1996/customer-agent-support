import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { renderReply } from "../render";
import type { CitationView } from "../engine/stream";

const citations: CitationView[] = [
  {
    index: 1,
    documentId: "d_order_1043",
    sourceType: "shopify",
    kind: "order",
    title: "Order #1043",
    snippet: "out for delivery",
    body: "…",
    author: "Maya Rourke",
    authorId: "p_maya",
    timestamp: new Date().toISOString(),
    relative: "just now",
    url: "#",
  },
];

describe("renderReply", () => {
  it("turns [[1]] into a clickable citation marker", () => {
    const { container } = render(<p>{renderReply("Shipped today[[1]].", citations)}</p>);
    const marker = container.querySelector('[data-testid="citation-marker"]');
    expect(marker).not.toBeNull();
    expect(marker?.getAttribute("data-citation-index")).toBe("1");
  });

  it("renders **bold** and `code` inline", () => {
    const { container } = render(
      <p>{renderReply("Order **#1043** on `USPS`", citations)}</p>,
    );
    expect(container.querySelector("strong")?.textContent).toBe("#1043");
    expect(container.querySelector("code")?.textContent).toBe("USPS");
  });

  it("renders plain text without markers untouched", () => {
    const { container } = render(<p>{renderReply("No citations here.", citations)}</p>);
    expect(container.textContent).toBe("No citations here.");
    expect(container.querySelector('[data-testid="citation-marker"]')).toBeNull();
  });
});
