// The game's state and the rules for changing it. No React, no browser:
// everything here is plain functions so it can be tested directly.

import type { PriceRules } from "./price";
import { priceFeedback } from "./price";

/**
 * With the price round: dish → dishDone (answer revealed) → price → priceDone (bill revealed) → result.
 * Without it: dish → result.
 */
export type Stage = "dish" | "dishDone" | "price" | "priceDone" | "result";
export type RoundStatus = "playing" | "won" | "lost";

export interface GameState {
  v: 1;
  puzzleNumber: number;
  /** Dish ids guessed, in order. null means the player skipped. */
  dishGuesses: (string | null)[];
  priceGuesses: number[];
  stage: Stage;
}

export interface GameRules extends PriceRules {
  dishGuesses: number;
  /** Whether the price round is played after the dish. */
  priceRound: boolean;
  priceTries: number;
}

export function newGame(puzzleNumber: number): GameState {
  return { v: 1, puzzleNumber, dishGuesses: [], priceGuesses: [], stage: "dish" };
}

export function dishStatus(s: GameState, answerId: string, rules: GameRules): RoundStatus {
  if (s.dishGuesses.includes(answerId)) return "won";
  return s.dishGuesses.length >= rules.dishGuesses ? "lost" : "playing";
}

export function priceStatus(s: GameState, actual: number, rules: GameRules): RoundStatus {
  if (s.priceGuesses.some((g) => priceFeedback(g, actual, rules).band === "spot")) return "won";
  return s.priceGuesses.length >= rules.priceTries ? "lost" : "playing";
}

/** How many clue cards are face up. All of them once the dish round is over. */
export function cluesRevealed(s: GameState, answerId: string, rules: GameRules): number {
  if (dishStatus(s, answerId, rules) !== "playing") return rules.dishGuesses;
  return Math.min(rules.dishGuesses, s.dishGuesses.length + 1);
}

export function guessDish(s: GameState, dishId: string | null, answerId: string, rules: GameRules): GameState {
  if (s.stage !== "dish" || dishStatus(s, answerId, rules) !== "playing") return s;
  if (dishId !== null && s.dishGuesses.includes(dishId)) return s;
  const next = { ...s, dishGuesses: [...s.dishGuesses, dishId] };
  if (dishStatus(next, answerId, rules) === "playing") return next;
  return { ...next, stage: rules.priceRound ? "dishDone" : "result" };
}

export function guessPrice(s: GameState, value: number, actual: number, rules: GameRules): GameState {
  if (s.stage !== "price" || priceStatus(s, actual, rules) !== "playing") return s;
  if (!Number.isFinite(value) || value <= 0) return s;
  const next = { ...s, priceGuesses: [...s.priceGuesses, Math.round(value)] };
  return priceStatus(next, actual, rules) === "playing" ? next : { ...next, stage: "priceDone" };
}

export function advance(s: GameState, rules: GameRules): GameState {
  if (s.stage === "dishDone") return { ...s, stage: rules.priceRound ? "price" : "result" };
  if (s.stage === "priceDone") return { ...s, stage: "result" };
  return s;
}

/** Accept a saved game only if it's for this puzzle and looks right; otherwise start fresh. */
export function restoreGame(raw: unknown, puzzleNumber: number, rules: GameRules): GameState {
  const fresh = newGame(puzzleNumber);
  if (typeof raw !== "object" || raw === null) return fresh;
  const r = raw as Partial<GameState>;
  if (r.v !== 1 || r.puzzleNumber !== puzzleNumber) return fresh;
  const stages: Stage[] = ["dish", "dishDone", "price", "priceDone", "result"];
  if (!Array.isArray(r.dishGuesses) || !Array.isArray(r.priceGuesses) || !stages.includes(r.stage as Stage)) {
    return fresh;
  }
  const dishGuesses = r.dishGuesses
    .filter((g): g is string | null => g === null || typeof g === "string")
    .slice(0, rules.dishGuesses);
  const priceGuesses = r.priceGuesses
    .filter((g): g is number => typeof g === "number" && g > 0)
    .slice(0, rules.priceTries);
  let stage = r.stage as Stage;
  // A game saved mid-price-round, after the price round was switched off, skips to the results.
  if (!rules.priceRound && stage !== "dish") stage = "result";
  return { v: 1, puzzleNumber, dishGuesses, priceGuesses, stage };
}
