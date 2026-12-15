import { describe, expect, it } from "vitest";
import { validateDeckInput } from "./validation";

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
