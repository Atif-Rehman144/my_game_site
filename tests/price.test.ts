import { describe, expect, it } from "vitest";
import { bestPriceBand, priceFeedback, priceMultiple } from "../src/lib/price";

const rules = { spotOnPercent: 10, closePercent: 25 };

describe("price feedback bands", () => {
  it("is spot on within 10%, boundaries included", () => {
    expect(priceFeedback(200, 200, rules)).toEqual({ band: "spot", direction: null });
    expect(priceFeedback(180, 200, rules).band).toBe("spot");
    expect(priceFeedback(220, 200, rules).band).toBe("spot");
  });

  it("is close within 25%, with a direction", () => {
    expect(priceFeedback(179, 200, rules)).toEqual({ band: "close", direction: "higher" });
    expect(priceFeedback(250, 200, rules)).toEqual({ band: "close", direction: "lower" });
    expect(priceFeedback(150, 200, rules)).toEqual({ band: "close", direction: "higher" });
  });

  it("is far beyond 25%: too low or too high", () => {
    expect(priceFeedback(149, 200, rules)).toEqual({ band: "far", direction: "higher" });
    expect(priceFeedback(251, 200, rules)).toEqual({ band: "far", direction: "lower" });
  });

  it("handles awkward percentages without rounding errors", () => {
    // 10% of 70 is 7: 63 and 77 are exactly on the edge.
    expect(priceFeedback(63, 70, rules).band).toBe("spot");
    expect(priceFeedback(77, 70, rules).band).toBe("spot");
    expect(priceFeedback(62, 70, rules).band).toBe("close");
  });

  it("reports the best band over several guesses", () => {
    expect(bestPriceBand([50, 170, 400], 200, rules)).toBe("close");
    expect(bestPriceBand([], 200, rules)).toBe("far");
  });

  it("computes the delivery multiple to one decimal", () => {
    expect(priceMultiple(180, 40)).toBe(4.5);
    expect(priceMultiple(380, 110)).toBe(3.5);
  });
});
