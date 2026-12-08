import { copy, fill } from "../config/copy";
import type { SiteConfig } from "../config/site";
import type { PriceBand } from "./price";

export interface ShareInput {
  puzzleNumber: number;
  dishWon: boolean;
  dishGuessesUsed: number;
  /** Only when the price round was played. */
  price?: { band: PriceBand; triesUsed: number; won: boolean };
}

/** The spoiler-free text the share button copies. */
export function buildShareText(input: ShareInput, site: SiteConfig): string {
  const e = site.shareEmoji;
  const dishEmoji = input.dishWon ? e.solved.repeat(input.dishGuessesUsed) : e.notSolved;
  const dishScore = `${input.dishWon ? input.dishGuessesUsed : "X"}/${site.dishGuesses}`;
  const values: Record<string, string | number> = {
    name: site.name,
    number: input.puzzleNumber,
    dishEmoji,
    dishScore,
    url: site.siteUrl,
  };
  const p = input.price;
  if (!p) return fill(site.shareTemplate, values);
  return fill(site.shareTemplateWithPrice, {
    ...values,
    priceEmoji: { spot: e.priceSpotOn, close: e.priceClose, far: e.priceOff }[p.band],
    priceResult: copy.shareWords[p.band],
    priceTries: `${p.won ? p.triesUsed : "X"}/${site.priceTries}`,
  });
}
