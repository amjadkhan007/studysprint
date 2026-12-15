import { describe, expect, it } from "vitest";
import { validateCardInput, validateDeckInput } from "./validation";

describe("validateDeckInput", () => {
  it("rejects a missing name with 'Name is required'", () => {
    expect(validateDeckInput({})).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });

  it("rejects an empty name with 'Name is required'", () => {
    expect(validateDeckInput({ name: "" })).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });

  it("rejects a whitespace-only name with 'Name is required'", () => {
    expect(validateDeckInput({ name: "   \t " })).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });

  it("accepts a name of exactly 100 characters", () => {
    const name = "a".repeat(100);
    expect(validateDeckInput({ name })).toEqual({ ok: true, value: { name } });
  });

  it("rejects a 101-character name with 'Name must be 100 characters or less'", () => {
    expect(validateDeckInput({ name: "a".repeat(101) })).toEqual({
      ok: false,
      errors: { name: "Name must be 100 characters or less" },
    });
  });

  it("trims surrounding whitespace from the saved name", () => {
    expect(validateDeckInput({ name: "  Spanish  " })).toEqual({
      ok: true,
      value: { name: "Spanish" },
    });
  });

  it("checks the length after trimming", () => {
    const name = "a".repeat(100);
    expect(validateDeckInput({ name: `  ${name}  ` })).toEqual({
      ok: true,
      value: { name },
    });
  });
});

describe("validateCardInput", () => {
  const ok = (front: string, back: string) => ({ ok: true, value: { front, back } });

  // Required by the assignment brief.
  it("rejects a card with an empty front with 'Front is required'", () => {
    expect(validateCardInput({ front: "", back: "hola" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  // Required by the assignment brief.
  it("rejects a card with a 201-character back with 'Back must be 200 characters or less'", () => {
    expect(validateCardInput({ front: "hello", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or less" },
    });
  });

  it("rejects a missing or whitespace-only back with 'Back is required'", () => {
    const expected = { ok: false, errors: { back: "Back is required" } };
    expect(validateCardInput({ front: "hello" })).toEqual(expected);
    expect(validateCardInput({ front: "hello", back: "  \n " })).toEqual(expected);
  });

  it("rejects a missing or whitespace-only front with 'Front is required'", () => {
    const expected = { ok: false, errors: { front: "Front is required" } };
    expect(validateCardInput({ back: "hola" })).toEqual(expected);
    expect(validateCardInput({ front: "   ", back: "hola" })).toEqual(expected);
  });

  it("rejects a 201-character front with 'Front must be 200 characters or less'", () => {
    expect(validateCardInput({ front: "f".repeat(201), back: "hola" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or less" },
    });
  });

  it("accepts exactly 200 characters on both sides", () => {
    const front = "f".repeat(200);
    const back = "b".repeat(200);
    expect(validateCardInput({ front, back })).toEqual(ok(front, back));
  });

  it("reports an error for each bad field at the same time", () => {
    expect(validateCardInput({ front: "", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back must be 200 characters or less" },
    });
  });

  it("trims both sides, and checks the length after trimming", () => {
    const back = "b".repeat(200);
    expect(validateCardInput({ front: "  hello  ", back: `  ${back}  ` })).toEqual(
      ok("hello", back),
    );
  });
});
