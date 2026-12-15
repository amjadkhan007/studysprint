import { describe, expect, it } from "vitest";
import { cardCountLabel, isUuid } from "./format";

describe("cardCountLabel", () => {
  it("uses the singular for one card", () => {
    expect(cardCountLabel(1)).toBe("1 card");
  });

  it("uses the plural for zero and for many cards", () => {
    expect(cardCountLabel(0)).toBe("0 cards");
    expect(cardCountLabel(12)).toBe("12 cards");
  });
});

describe("isUuid", () => {
  it("accepts a real deck id", () => {
    expect(isUuid("c4351d41-a1e6-457a-9108-8f5370b2ec3c")).toBe(true);
  });

  it("rejects malformed ids so they become 'not found' instead of a database error", () => {
    expect(isUuid("not-a-uuid")).toBe(false);
    expect(isUuid("")).toBe(false);
    expect(isUuid("c4351d41-a1e6-457a-9108-8f5370b2ec3")).toBe(false); // one char short
    expect(isUuid("c4351d41-a1e6-457a-9108-8f5370b2ec3c; drop table cards")).toBe(false);
  });
});
