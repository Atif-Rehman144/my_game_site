// The copy-paste examples in EDITING.md must actually work.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import dishes from "../data/dishes.json";
import puzzles from "../data/puzzles.json";
import { validateContent } from "../src/lib/validate";

const guide = readFileSync(resolve(import.meta.dirname, "../EDITING.md"), "utf8");
const jsonBlocks = [...guide.matchAll(/```json\n([\s\S]*?)```/g)].map((m) => m[1]);
const objects = jsonBlocks.filter((b) => b.trim().startsWith("{")).map((b) => JSON.parse(b));

describe("EDITING.md examples", () => {
  it("contains a dish example and a puzzle example", () => {
    expect(objects.some((o) => "diet" in o)).toBe(true);
    expect(objects.some((o) => "clues" in o)).toBe(true);
  });

  it("pass the content check when pasted in", () => {
    const newDishes = [...dishes, ...objects.filter((o) => "diet" in o)];
    const newPuzzles = [...puzzles, ...objects.filter((o) => "clues" in o)];
    expect(validateContent(newDishes, newPuzzles)).toEqual([]);
  });
});
