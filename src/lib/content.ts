import dishesJson from "../../data/dishes.json";
import puzzlesJson from "../../data/puzzles.json";
import { site } from "../config/site";
import type { GameRules } from "./game";
import { buildSearchIndex } from "./search";
import type { Dish, Puzzle } from "./types";

// The JSON files are checked at build time (see build/brandPlugin.ts),
// so here they can be trusted to have the right shape.
export const dishes = dishesJson as Dish[];
export const puzzles = puzzlesJson as Puzzle[];
export const dishById = new Map(dishes.map((d) => [d.id, d]));
export const searchIndex = buildSearchIndex(dishes);

export const rules: GameRules = {
  dishGuesses: site.dishGuesses,
  priceRound: site.priceRound,
  priceTries: site.priceTries,
  spotOnPercent: site.spotOnPercent,
  closePercent: site.closePercent,
};
