import { describe, expect, it } from "vitest";
import { formatCountdown, msUntilNextPuzzle, puzzleIndexFor, puzzleNumberFor } from "../src/lib/date";

describe("puzzle number from the date", () => {
  const launch = "2026-12-08";

  it("is 1 on launch day, at any time of day", () => {
    expect(puzzleNumberFor(new Date(2026, 11, 8, 0, 0, 1), launch)).toBe(1);
    expect(puzzleNumberFor(new Date(2026, 11, 8, 23, 59, 59), launch)).toBe(1);
  });

  it("goes up by one each local day", () => {
    expect(puzzleNumberFor(new Date(2026, 11, 9, 0, 0, 0), launch)).toBe(2);
    expect(puzzleNumberFor(new Date(2026, 11, 20, 12), launch)).toBe(13);
  });

  it("crosses month and year boundaries", () => {
    expect(puzzleNumberFor(new Date(2027, 0, 1, 9), launch)).toBe(25);
    expect(puzzleNumberFor(new Date(2027, 1, 28, 9), launch)).toBe(83);
    expect(puzzleNumberFor(new Date(2028, 1, 29, 9), launch)).toBe(449); // leap day
  });

  it("is never below 1 before launch", () => {
    expect(puzzleNumberFor(new Date(2026, 10, 1), launch)).toBe(1);
  });

  it("is not thrown off by daylight-saving style clock jumps (uses calendar days)", () => {
    // Two times 23 hours apart that fall on consecutive calendar days.
    const a = new Date(2027, 2, 27, 0, 30);
    const b = new Date(2027, 2, 28, 23, 30);
    expect(puzzleNumberFor(b, launch) - puzzleNumberFor(a, launch)).toBe(1);
  });

  it("rejects a badly written launch date", () => {
    expect(() => puzzleNumberFor(new Date(), "8/12/2026")).toThrow(/2026-12-08/);
  });
});

describe("puzzle index (looping)", () => {
  it("maps puzzle numbers onto the list in order", () => {
    expect(puzzleIndexFor(1, 60)).toBe(0);
    expect(puzzleIndexFor(60, 60)).toBe(59);
  });
  it("loops back to the start when puzzles run out", () => {
    expect(puzzleIndexFor(61, 60)).toBe(0);
    expect(puzzleIndexFor(125, 60)).toBe(4);
  });
});

describe("countdown", () => {
  it("counts to the next local midnight", () => {
    expect(msUntilNextPuzzle(new Date(2026, 11, 8, 23, 0, 0))).toBe(3_600_000);
  });
  it("formats as H:MM:SS", () => {
    expect(formatCountdown(3_600_000 + 61_000)).toBe("1:01:01");
    expect(formatCountdown(-5)).toBe("0:00:00");
  });
});
