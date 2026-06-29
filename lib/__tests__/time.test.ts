import { describe, it, expect } from "vitest";
import { relativeTime, isoAgo, minutes, hours, days, clockTime } from "../time";

describe("relativeTime", () => {
  const now = new Date("2026-06-24T12:00:00Z");

  it("reads 'just now' for very recent timestamps", () => {
    expect(relativeTime(isoAgo(0, now.getTime()), now)).toBe("just now");
  });

  it("formats minutes, hours, and days", () => {
    expect(relativeTime(isoAgo(minutes(5), now.getTime()), now)).toBe("5 minutes ago");
    expect(relativeTime(isoAgo(hours(3), now.getTime()), now)).toBe("3 hours ago");
    expect(relativeTime(isoAgo(days(2), now.getTime()), now)).toBe("2 days ago");
  });

  it("singularizes a count of one", () => {
    expect(relativeTime(isoAgo(hours(1), now.getTime()), now)).toBe("1 hour ago");
  });
});

describe("clockTime", () => {
  it("formats an ISO timestamp as a short clock label", () => {
    expect(clockTime("2026-06-24T14:05:00")).toMatch(/2:05/);
  });
});
