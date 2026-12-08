export type PriceBand = "spot" | "close" | "far";

export interface PriceFeedback {
  band: PriceBand;
  /** Which way the real price is from the guess. null when spot on. */
  direction: "higher" | "lower" | null;
}

export interface PriceRules {
  spotOnPercent: number;
  closePercent: number;
}

/** How close a price guess is: within spotOnPercent = spot on, within closePercent = close, else far. */
export function priceFeedback(guess: number, actual: number, rules: PriceRules): PriceFeedback {
  const diff = Math.abs(guess - actual);
  // Compare using whole numbers to avoid rounding surprises at the exact boundary.
  if (diff * 100 <= rules.spotOnPercent * actual) return { band: "spot", direction: null };
  const direction = guess < actual ? "higher" : "lower";
  if (diff * 100 <= rules.closePercent * actual) return { band: "close", direction };
  return { band: "far", direction };
}

/** The best result across all of a player's price guesses. */
export function bestPriceBand(guesses: number[], actual: number, rules: PriceRules): PriceBand {
  const order: PriceBand[] = ["spot", "close", "far"];
  let best: PriceBand = "far";
  for (const g of guesses) {
    const b = priceFeedback(g, actual, rules).band;
    if (order.indexOf(b) < order.indexOf(best)) best = b;
  }
  return best;
}

/** Delivery price divided by home cost, one decimal place, e.g. 3.4. */
export function priceMultiple(delivery: number, home: number): number {
  return Math.round((delivery / home) * 10) / 10;
}
