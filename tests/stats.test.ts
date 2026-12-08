import { describe, expect, it } from "vitest";
import { emptyStats, recordResult, sanitizeStats, visibleStreak, winRate } from "../src/lib/stats";

const G = 6;

describe("streaks", () => {
  it("starts at 1 on a first win", () => {
    const s = recordResult(emptyStats(G), 1, true, 3, G);
    expect(s.currentStreak).toBe(1);
    expect(s.bestStreak).toBe(1);
  });

  it("grows with wins on consecutive days", () => {
    let s = emptyStats(G);
    for (const day of [1, 2, 3, 4]) s = recordResult(s, day, true, 2, G);
    expect(s.currentStreak).toBe(4);
    expect(s.bestStreak).toBe(4);
  });

  it("resets to 0 on a loss but keeps the best", () => {
    let s = emptyStats(G);
    s = recordResult(s, 1, true, 2, G);
    s = recordResult(s, 2, true, 2, G);
    s = recordResult(s, 3, false, 6, G);
    expect(s.currentStreak).toBe(0);
    expect(s.bestStreak).toBe(2);
  });

  it("restarts at 1 after a skipped day", () => {
    let s = emptyStats(G);
    s = recordResult(s, 1, true, 2, G);
    s = recordResult(s, 2, true, 2, G);
    s = recordResult(s, 4, true, 2, G);
    expect(s.currentStreak).toBe(1);
    expect(s.bestStreak).toBe(2);
  });

  it("shows 0 once a day has been missed, even before the next game", () => {
    let s = emptyStats(G);
    s = recordResult(s, 5, true, 2, G);
    expect(visibleStreak(s, 5)).toBe(1);
    expect(visibleStreak(s, 6)).toBe(1); // still alive today, not played yet
    expect(visibleStreak(s, 7)).toBe(0); // missed day 6
  });

  it("never counts the same puzzle twice", () => {
    let s = recordResult(emptyStats(G), 1, true, 2, G);
    s = recordResult(s, 1, true, 2, G);
    expect(s.played).toBe(1);
    expect(s.currentStreak).toBe(1);
  });
});

describe("totals", () => {
  it("tracks played, win rate and guess distribution", () => {
    let s = emptyStats(G);
    s = recordResult(s, 1, true, 1, G);
    s = recordResult(s, 2, true, 3, G);
    s = recordResult(s, 3, false, 6, G);
    expect(s.played).toBe(3);
    expect(winRate(s)).toBe(67);
    expect(s.distribution).toEqual([1, 0, 1, 0, 0, 0, 1]);
  });

  it("survives junk in storage", () => {
    expect(sanitizeStats("nonsense", G)).toEqual(emptyStats(G));
    expect(sanitizeStats({ played: -4, wins: "x" }, G).played).toBe(0);
  });
});
