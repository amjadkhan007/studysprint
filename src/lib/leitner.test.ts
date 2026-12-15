import { describe, expect, it } from "vitest";
import { buildSession, nextBox, SESSION_SIZE } from "./leitner";

describe("nextBox", () => {
  // Required by the assignment brief.
  it("moves a card in box 2 answered correctly to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  // Required by the assignment brief.
  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  // Required by the assignment brief.
  it("sends a card in box 4 answered wrong back to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  it("moves a card in box 4 answered correctly to box 5", () => {
    expect(nextBox(4, true)).toBe(5);
  });

  it("moves a new card in box 1 answered correctly to box 2", () => {
    expect(nextBox(1, true)).toBe(2);
  });

  it("keeps a card in box 1 answered wrong in box 1", () => {
    expect(nextBox(1, false)).toBe(1);
  });
});

type TestCard = { id: string; box: number; lastReviewedAt: string | null };
const card = (id: string, box: number, lastReviewedAt: string | null = null): TestCard => ({
  id,
  box,
  lastReviewedAt,
});
const ids = (cards: TestCard[]) => cards.map((c) => c.id);

describe("buildSession", () => {
  // Required by the assignment brief.
  it("given cards in boxes 3, 1, 2, puts the box-1 card first", () => {
    const session = buildSession([card("in-3", 3), card("in-1", 1), card("in-2", 2)]);
    expect(session[0].id).toBe("in-1");
    expect(ids(session)).toEqual(["in-1", "in-2", "in-3"]);
  });

  it("puts never-studied cards before studied cards in the same box", () => {
    const session = buildSession([card("studied", 1, "2026-12-01T10:00:00Z"), card("new", 1)]);
    expect(ids(session)).toEqual(["new", "studied"]);
  });

  it("puts the card studied longest ago first within a box", () => {
    const session = buildSession([
      card("recent", 2, "2026-12-10T10:00:00Z"),
      card("oldest", 2, "2026-11-01T10:00:00Z"),
      card("middle", 2, "2026-12-01T10:00:00Z"),
    ]);
    expect(ids(session)).toEqual(["oldest", "middle", "recent"]);
  });

  it(`caps a 15-card deck at ${SESSION_SIZE} cards, taken from the lowest boxes`, () => {
    const many = (box: number, n: number) => Array.from({ length: n }, (_, i) => card(`box${box}-${i}`, box));
    // 4 in box 1, 4 in box 3, 7 in box 5 = 15 cards, given in a shuffled order.
    const session = buildSession([...many(5, 7), ...many(1, 4), ...many(3, 4)]);
    expect(session).toHaveLength(10);
    // All of box 1 and box 3 make the cut; only 2 of the 7 box-5 cards do.
    expect(session.map((c) => c.box)).toEqual([1, 1, 1, 1, 3, 3, 3, 3, 5, 5]);
  });

  it("studies a small deck in full", () => {
    expect(buildSession([card("a", 3), card("b", 1), card("c", 2), card("d", 5)])).toHaveLength(4);
  });

  it("gives an empty session for an empty deck", () => {
    expect(buildSession([])).toEqual([]);
  });

  it("does not change the array it is given", () => {
    const input = [card("in-3", 3), card("in-1", 1)];
    buildSession(input);
    expect(ids(input)).toEqual(["in-3", "in-1"]);
  });
});
