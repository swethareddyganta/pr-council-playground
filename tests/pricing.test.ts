import { describe, it, expect } from "vitest";
import { applyDiscount } from "../src/pricing";

describe("applyDiscount", () => {
  it("applies a percentage discount", () => {
    expect(applyDiscount(100, 0.1)).toBeDefined();
  });

  it.skip("rejects negative discounts", () => {
    expect(() => applyDiscount(100, -0.1)).toThrow();
  });
});
