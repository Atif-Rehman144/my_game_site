import { describe, expect, it } from "vitest";
import dishes from "../data/dishes.json";
import puzzles from "../data/puzzles.json";
import { site } from "../src/config/site";
import { findLeak, parseJsonFile, validateContent } from "../src/lib/validate";

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

describe("the real content", () => {
  it("passes every check", () => {
    expect(validateContent(dishes, puzzles)).toEqual([]);
  });
  it("has at least a month of puzzles, about four in five Indian", () => {
    expect(puzzles.length).toBeGreaterThanOrEqual(30);
    const byId = new Map(dishes.map((d) => [d.id, d]));
    const indian = puzzles.filter((p) => /Indian|Indo-Chinese/.test(byId.get(p.dish)!.region)).length;
    expect(indian / puzzles.length).toBeGreaterThanOrEqual(0.75);
    expect(indian / puzzles.length).toBeLessThanOrEqual(0.85);
  });
  it.runIf(!site.priceRound)("doesn't need prices while the price round is off", () => {
    const p = clone(puzzles) as Record<string, unknown>[];
    for (const field of ["serving", "deliveryPrice", "homeCost"]) delete p[0][field];
    expect(validateContent(dishes, p)).toEqual([]);
  });
});

describe("plain-language errors", () => {
  const firstName = () => dishes.find((d) => d.id === puzzles[0].dish)!.name;

  it("names the puzzle when a clue contains the dish name", () => {
    const p = clone(puzzles);
    p[0].clues[2] = `Now make the ${firstName()} the usual way.`;
    expect(validateContent(dishes, p)).toContain(
      `Puzzle 1 ("${firstName()}"): clue 3 contains the dish name. Reword it so it doesn't give the answer away.`,
    );
  });

  it("catches a single word from the name, and its variations", () => {
    expect(findLeak("Serve with buns.", "Pav Bhaji", [])).toBeNull();
    expect(findLeak("Serve with two pavs.", "Pav Bhaji", [])).toMatch(/"pavs"/);
    expect(findLeak("Roll it up tight.", "Kathi Roll", [])).toMatch(/"roll"/);
    expect(findLeak("Keep rolling.", "Kathi Roll", [])).toMatch(/too close to "roll"/);
    expect(findLeak("Bake in a tandoor.", "Tandoori Chicken", [])).toMatch(/tandoor/);
    expect(findLeak("Also known as murgh makhani.", "Butter Chicken", ["Murgh Makhani"])).toMatch(/another name/);
  });

  it("reports a wrong number of clues", () => {
    const p = clone(puzzles);
    p[1].clues.pop();
    expect(validateContent(dishes, p).join("\n")).toMatch(/^Puzzle 2 \(".+"\): has 5 clues; it needs exactly 6\.$/m);
  });

  it("suggests the right id for a misspelt dish", () => {
    const p = clone(puzzles);
    p[0].dish = "pav-bahji";
    expect(validateContent(dishes, p).join("\n")).toMatch(/isn't in data\/dishes\.json\. Did you mean "pav-bhaji"\?/);
  });

  it("explains a price written as text", () => {
    const p = clone(puzzles) as unknown as Record<string, unknown>[];
    p[0].deliveryPrice = "180 rs";
    expect(validateContent(dishes, p).join("\n")).toMatch(/must be a whole number .* like 180 \(found "180 rs"\)/);
  });

  it("spots swapped prices", () => {
    const p = clone(puzzles);
    [p[0].deliveryPrice, p[0].homeCost] = [p[0].homeCost, p[0].deliveryPrice];
    expect(validateContent(dishes, p).join("\n")).toMatch(/Are the two numbers swapped\?/);
  });

  it("rejects a dish region that isn't on the list, pointing to where to add it", () => {
    const d = clone(dishes);
    d[0].region = "Narth Indian";
    expect(validateContent(d, puzzles).join("\n")).toMatch(
      /Dish 1 \(".+"\): "region" is "Narth Indian".*Did you mean "North Indian"\?.*src\/config\/categories\.ts/,
    );
  });

  it("rejects duplicate ids and a misspelt field name", () => {
    const d = clone(dishes) as unknown as Record<string, unknown>[];
    d[1].id = d[0].id;
    d[2].cuisine = "x";
    const out = validateContent(d, puzzles).join("\n");
    expect(out).toMatch(/both use the id/);
    expect(out).toMatch(/unknown field "cuisine"/);
  });

  it("rejects the same dish used twice", () => {
    const p = clone(puzzles);
    p[5].dish = p[0].dish;
    expect(validateContent(dishes, p).join("\n")).toMatch(/Puzzles 1 and 6 are both/);
  });

  it("explains broken JSON with a line number", () => {
    const r = parseJsonFile('[\n  {"a": 1},\n  {"b": 2},\n]', "data/puzzles.json");
    expect(r.error).toMatch(/data\/puzzles\.json isn't valid JSON \(the problem is on or just before line 4\)/);
  });
});
