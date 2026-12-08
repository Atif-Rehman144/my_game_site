import type { Dish } from "./types";
import { basicNormalize } from "./text";

/**
 * A looser spelling key so common Indian-English spelling variations
 * match each other: paav/pav, paneer/panir, bhaji/baji, biryani/biriyani,
 * golgappa/golgapa, wada/vada.
 */
export function foldSpelling(normalized: string): string {
  return normalized
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/w/g, "v")
    .replace(/y/g, "i")
    .replace(/([bdgkt])h/g, "$1")
    .replace(/([a-z])\1+/g, "$1");
}

export interface SearchResult {
  dish: Dish;
  /** Set when the match came from an alias rather than the main name. */
  matchedAlias?: string;
  score: number;
}

/** Lower is better. Returns null when the term doesn't match. */
function scoreTerm(term: string, query: string): number | null {
  if (!query) return null;
  if (term === query) return 0;
  if (term.startsWith(query)) return 1;
  const termWords = term.split(" ");
  const queryWords = query.split(" ");
  if (termWords.some((w) => w.startsWith(query))) return 2;
  if (queryWords.length > 1 && queryWords.every((q) => termWords.some((w) => w.startsWith(q)))) return 2;
  if (term.replace(/ /g, "").startsWith(query.replace(/ /g, ""))) return 2;
  if (query.length >= 3 && term.includes(query)) return 3;
  return null;
}

interface Indexed {
  dish: Dish;
  terms: { text: string; raw: string; folded: string; isAlias: boolean }[];
}

export function buildSearchIndex(dishes: Dish[]): Indexed[] {
  return dishes.map((dish) => ({
    dish,
    terms: [dish.name, ...dish.aliases].map((text, i) => {
      const raw = basicNormalize(text);
      return { text, raw, folded: foldSpelling(raw), isAlias: i > 0 };
    }),
  }));
}

/** Autocomplete: dishes matching what the player typed, best first. */
export function searchDishes(
  index: Indexed[],
  query: string,
  exclude: ReadonlySet<string> = new Set(),
  limit = 8,
): SearchResult[] {
  const q = basicNormalize(query);
  if (!q) return [];
  const qf = foldSpelling(q);
  const results: SearchResult[] = [];
  for (const { dish, terms } of index) {
    if (exclude.has(dish.id)) continue;
    let best: SearchResult | null = null;
    for (const t of terms) {
      const s1 = scoreTerm(t.raw, q);
      const s2 = scoreTerm(t.folded, qf);
      const s = Math.min(s1 ?? Infinity, s2 === null ? Infinity : s2 + 0.25);
      if (s === Infinity) continue;
      const score = s + (t.isAlias ? 0.5 : 0);
      if (!best || score < best.score) {
        best = { dish, score, matchedAlias: t.isAlias ? t.text : undefined };
      }
    }
    if (best) results.push(best);
  }
  results.sort(
    (a, b) => a.score - b.score || a.dish.name.length - b.dish.name.length || a.dish.name.localeCompare(b.dish.name),
  );
  return results.slice(0, limit);
}
