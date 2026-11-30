import { formatPrice, getDiscountedPrice, getSavingsAmount } from "./price";

describe("formatPrice", () => {
  it("formats a number as USD currency", () => {
    expect(formatPrice(9.99)).toBe("$9.99");
  });

  it("rounds to two decimal places", () => {
    expect(formatPrice(10)).toBe("$10.00");
  });

  it("formats zero", () => {
    expect(formatPrice(0)).toBe("$0.00");
  });
});

describe("getDiscountedPrice", () => {
  it("returns the original price when there is no discount", () => {
    expect(getDiscountedPrice(100, 0)).toBe(100);
  });

  it("applies a percentage discount", () => {
    expect(getDiscountedPrice(100, 10)).toBe(90);
  });

  it("handles fractional discounts", () => {
    expect(getDiscountedPrice(9.99, 10.48)).toBeCloseTo(8.943, 2);
  });
});

describe("getSavingsAmount", () => {
  it("returns 0 when there is no discount", () => {
    expect(getSavingsAmount(100, 0)).toBe(0);
  });

  it("returns the amount saved for a given discount", () => {
    expect(getSavingsAmount(100, 25)).toBe(25);
  });
});
