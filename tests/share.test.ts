import { describe, expect, it } from "vitest";
import dishes from "../data/dishes.json";
import puzzles from "../data/puzzles.json";
import { site } from "../src/config/site";
import { buildShareText } from "../src/lib/share";

describe("share text", () => {
  const won = buildShareText(
    { puzzleNumber: 12, dishWon: true, dishGuessesUsed: 3, priceBand: "spot", priceTriesUsed: 2, priceWon: true },
    site,
  );

  it("follows the template in site.ts", () => {
    const lines = won.split("\n");
    expect(lines[0]).toBe(`${site.name} #12`);
    expect(lines[1]).toBe(`Dish ${site.shareEmoji.solved.repeat(3)} 3/${site.dishGuesses}`);
    expect(lines[2]).toContain("spot on");
    expect(lines[3]).toBe(site.siteUrl);
  });

  it("marks an unsolved dish with X", () => {
    const lost = buildShareText(
      { puzzleNumber: 3, dishWon: false, dishGuessesUsed: 6, priceBand: "far", priceTriesUsed: 3, priceWon: false },
      site,
    );
    expect(lost).toContain(`${site.shareEmoji.notSolved} X/${site.dishGuesses}`);
  });

  it("never contains a dish name (no spoilers)", () => {
    const lower = won.toLowerCase();
    for (const d of dishes) expect(lower.includes(d.name.toLowerCase()), d.name).toBe(false);
    expect(puzzles.length).toBeGreaterThan(0);
  });
});
