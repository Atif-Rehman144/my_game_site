import { describe, expect, it } from "vitest";
import dishes from "../data/dishes.json";
import { buildSearchIndex, foldSpelling, searchDishes } from "../src/lib/search";
import type { Dish } from "../src/lib/types";

const index = buildSearchIndex(dishes as Dish[]);
const names = (q: string, exclude: string[] = []) => searchDishes(index, q, new Set(exclude)).map((r) => r.dish.name);

describe("autocomplete", () => {
  it("finds a dish by the start of its name", () => {
    expect(names("pav")[0]).toBe("Pav Bhaji");
  });

  it("finds a dish by an alias and alternate spelling", () => {
    expect(names("Paav Bhaji")[0]).toBe("Pav Bhaji");
    expect(names("golgappa")[0]).toBe("Pani Puri");
    expect(names("rosogolla")[0]).toBe("Rasgulla");
  });

  it("tells the player which alias matched", () => {
    const r = searchDishes(index, "murgh makh")[0];
    expect(r.dish.name).toBe("Butter Chicken");
    expect(r.matchedAlias).toBe("Murgh Makhani");
  });

  it("tolerates common spelling variations not listed as aliases", () => {
    expect(names("panir tikka")[0]).toBe("Paneer Tikka");
    expect(names("biriyani")).toContain("Chicken Biryani");
    expect(names("dokla")[0]).toBe("Dhokla");
  });

  it("matches a later word in the name", () => {
    expect(names("bhaji")).toContain("Pav Bhaji");
    expect(names("paneer")).toEqual(expect.arrayContaining(["Palak Paneer", "Paneer Tikka"]));
  });

  it("ignores case, accents and punctuation", () => {
    expect(names("CRÈME brûlée")[0]).toBe("Creme Brulee");
    expect(names("fish & chips")[0]).toBe("Fish and Chips");
  });

  it("leaves out dishes already guessed", () => {
    expect(names("pav bhaji", ["pav-bhaji"])).not.toContain("Pav Bhaji");
  });

  it("returns nothing for an empty or unmatched query", () => {
    expect(names("   ")).toEqual([]);
    expect(names("zzzqqq")).toEqual([]);
  });

  it("limits the list length", () => {
    expect(names("a").length).toBeLessThanOrEqual(8);
  });

  it("folds spellings predictably", () => {
    expect(foldSpelling("paav bhaaji")).toBe(foldSpelling("pav bhaji"));
    expect(foldSpelling("wada")).toBe(foldSpelling("vada"));
  });
});
