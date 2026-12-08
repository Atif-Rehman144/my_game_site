/** Lowercase, strip accents, turn "&" into "and", keep only letters/digits/spaces. */
export function basicNormalize(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

/** Split text into normalized words. */
export function words(input: string): string[] {
  const n = basicNormalize(input);
  return n ? n.split(" ") : [];
}

/** Small linking words that don't count as "words from the dish name". */
export const NAME_STOPWORDS = new Set([
  "and", "with", "the", "of", "in", "n", "a", "al", "ka", "ki", "ke", "di", "da", "de", "e",
]);

/**
 * True when two words are "the same word" for leak-checking:
 * equal, a simple plural (momo/momos, dosa/dosas), or one is the start of
 * the other and the shorter one is at least 4 letters (roll/rolled,
 * tandoor/tandoori, butter/buttery).
 */
export function sameWord(a: string, b: string): boolean {
  if (a === b) return true;
  if (a + "s" === b || b + "s" === a || a + "es" === b || b + "es" === a) return true;
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  return short.length >= 4 && long.startsWith(short);
}
