import { describe, expect, it } from "vitest";
import dishes from "../data/dishes.json";
import puzzles from "../data/puzzles.json";
import { site } from "../src/config/site";
import { buildShareText } from "../src/lib/share";

describe("share text", () => {
  const won = buildShareText({ puzzleNumber: 12, dishWon: true, dishGuessesUsed: 3 }, site);
  const withPrice = buildShareText(
    { puzzleNumber: 12, dishWon: true, dishGuessesUsed: 3, price: { band: "spot", triesUsed: 2, won: true } },
    site,
  );

  it("follows shareTemplate in site.ts", () => {
    const lines = won.split("\n");
    expect(lines[0]).toBe(`${site.name} #12`);
    expect(lines[1]).toBe(`${site.shareEmoji.solved.repeat(3)} 3/${site.dishGuesses}`);
    expect(lines[2]).toBe(site.siteUrl);
  });

  it("uses shareTemplateWithPrice when the price round was played", () => {
    const lines = withPrice.split("\n");
    expect(lines[1]).toBe(`Dish ${site.shareEmoji.solved.repeat(3)} 3/${site.dishGuesses}`);
    expect(lines[2]).toBe(`Price ${site.shareEmoji.priceSpotOn} spot on 2/${site.priceTries}`);
    expect(lines[3]).toBe(site.siteUrl);
  });

  it("leaves no {placeholders} unfilled", () => {
    expect(won).not.toMatch(/\{\w+\}/);
    expect(withPrice).not.toMatch(/\{\w+\}/);
  });

  it("marks an unsolved dish with X", () => {
    const lost = buildShareText({ puzzleNumber: 3, dishWon: false, dishGuessesUsed: 6 }, site);
    expect(lost).toContain(`${site.shareEmoji.notSolved} X/${site.dishGuesses}`);
  });

  it("never contains a dish name (no spoilers)", () => {
    for (const text of [won, withPrice]) {
      const lower = text.toLowerCase();
      for (const d of dishes) expect(lower.includes(d.name.toLowerCase()), d.name).toBe(false);
    }
    expect(puzzles.length).toBeGreaterThan(0);
  });
});
