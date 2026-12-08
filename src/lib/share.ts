import { copy, fill } from "../config/copy";
import type { SiteConfig } from "../config/site";
import type { PriceBand } from "./price";

export interface ShareInput {
  puzzleNumber: number;
  dishWon: boolean;
  dishGuessesUsed: number;
  priceBand: PriceBand;
  priceTriesUsed: number;
  priceWon: boolean;
}

/** The spoiler-free text the share button copies. */
export function buildShareText(input: ShareInput, site: SiteConfig): string {
  const e = site.shareEmoji;
  const dishEmoji = input.dishWon ? e.solved.repeat(input.dishGuessesUsed) : e.notSolved;
  const dishScore = `${input.dishWon ? input.dishGuessesUsed : "X"}/${site.dishGuesses}`;
  const priceEmoji = { spot: e.priceSpotOn, close: e.priceClose, far: e.priceOff }[input.priceBand];
  const priceTries = `${input.priceWon ? input.priceTriesUsed : "X"}/${site.priceTries}`;
  return fill(site.shareTemplate, {
    name: site.name,
    number: input.puzzleNumber,
    dishEmoji,
    dishScore,
    priceEmoji,
    priceResult: copy.shareWords[input.priceBand],
    priceTries,
    url: site.siteUrl,
  });
}
