import { describe, expect, it } from "vitest";
import { advance, cluesRevealed, dishStatus, guessDish, guessPrice, newGame, restoreGame } from "../src/lib/game";

// Most tests play with the price round switched on (the fuller game);
// "without the price round" below covers the switch turned off.
const rules = { dishGuesses: 6, priceRound: true, priceTries: 3, spotOnPercent: 10, closePercent: 25 };
const dishOnly = { ...rules, priceRound: false };
const ANSWER = "pav-bhaji";

describe("dish round", () => {
  it("starts with one clue showing", () => {
    expect(cluesRevealed(newGame(1), ANSWER, rules)).toBe(1);
  });

  it("reveals a clue for each wrong guess or skip", () => {
    let s = guessDish(newGame(1), "vada-pav", ANSWER, rules);
    s = guessDish(s, null, ANSWER, rules);
    expect(cluesRevealed(s, ANSWER, rules)).toBe(3);
    expect(dishStatus(s, ANSWER, rules)).toBe("playing");
  });

  it("refuses a dish that was already guessed", () => {
    const s = guessDish(newGame(1), "vada-pav", ANSWER, rules);
    expect(guessDish(s, "vada-pav", ANSWER, rules)).toBe(s);
  });

  it("is won by the right dish and moves on", () => {
    const s = guessDish(newGame(1), ANSWER, ANSWER, rules);
    expect(dishStatus(s, ANSWER, rules)).toBe("won");
    expect(s.stage).toBe("dishDone");
    expect(cluesRevealed(s, ANSWER, rules)).toBe(6);
  });

  it("is lost after six misses, and then ignores more guesses", () => {
    let s = newGame(1);
    for (let i = 0; i < 6; i++) s = guessDish(s, null, ANSWER, rules);
    expect(dishStatus(s, ANSWER, rules)).toBe("lost");
    expect(s.stage).toBe("dishDone");
    expect(guessDish(s, ANSWER, ANSWER, rules)).toBe(s);
  });
});

describe("price round", () => {
  const atPrice = () => advance(guessDish(newGame(1), ANSWER, ANSWER, rules), rules);

  it("is played after the dish round", () => {
    expect(atPrice().stage).toBe("price");
  });

  it("ends on a spot-on guess", () => {
    const s = guessPrice(atPrice(), 185, 180, rules);
    expect(s.stage).toBe("priceDone");
  });

  it("ends after three tries", () => {
    let s = atPrice();
    for (const g of [50, 60, 70]) s = guessPrice(s, g, 180, rules);
    expect(s.priceGuesses).toHaveLength(3);
    expect(s.stage).toBe("priceDone");
    expect(advance(s, rules).stage).toBe("result");
  });

  it("ignores nonsense prices", () => {
    const s = atPrice();
    expect(guessPrice(s, NaN, 180, rules)).toBe(s);
    expect(guessPrice(s, -5, 180, rules)).toBe(s);
  });
});

describe("without the price round", () => {
  it("goes straight to the results after a win", () => {
    const s = guessDish(newGame(1), ANSWER, ANSWER, dishOnly);
    expect(s.stage).toBe("result");
  });
  it("goes straight to the results after a loss", () => {
    let s = newGame(1);
    for (let i = 0; i < 6; i++) s = guessDish(s, null, ANSWER, dishOnly);
    expect(s.stage).toBe("result");
  });
  it("moves a game saved mid-price-round on to the results", () => {
    const saved = advance(guessDish(newGame(2), ANSWER, ANSWER, rules), rules);
    expect(saved.stage).toBe("price");
    expect(restoreGame(saved, 2, dishOnly).stage).toBe("result");
  });
  it("keeps an unfinished dish round as it was", () => {
    const s = guessDish(newGame(2), "vada-pav", ANSWER, dishOnly);
    expect(restoreGame(s, 2, dishOnly)).toEqual(s);
  });
});

describe("restoring a saved game", () => {
  it("restores the same puzzle exactly", () => {
    const s = guessDish(newGame(4), "vada-pav", ANSWER, rules);
    expect(restoreGame(JSON.parse(JSON.stringify(s)), 4, rules)).toEqual(s);
  });
  it("starts fresh for a different day or broken data", () => {
    const s = guessDish(newGame(4), "vada-pav", ANSWER, rules);
    expect(restoreGame(s, 5, rules)).toEqual(newGame(5));
    expect(restoreGame("garbage", 5, rules)).toEqual(newGame(5));
    expect(restoreGame({ v: 1, puzzleNumber: 5, stage: "nope" }, 5, rules)).toEqual(newGame(5));
  });
});
