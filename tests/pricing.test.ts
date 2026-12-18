import { describe, it, expect } from "vitest";
import { applyDiscount } from "../src/pricing";

describe("applyDiscount", () => {
  it("applies a percentage discount", () => {
    expect(applyDiscount(100, 0.1)).toBe(90);
  });

  it("rejects negative discounts", () => {
    expect(() => applyDiscount(100, -0.1)).toThrow();
  });
});
