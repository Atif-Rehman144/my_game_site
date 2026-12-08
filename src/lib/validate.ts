// Content checker for data/dishes.json and data/puzzles.json.
// Runs during every build (see build/brandPlugin.ts) and in `npm run check-content`.
// Every message names the entry and says what to fix, in plain language.

import { courses, diets, regions } from "../config/categories.ts";
import { site } from "../config/site.ts";
import { NAME_STOPWORDS, basicNormalize, sameWord, words } from "./text.ts";

const DISH_FIELDS = ["id", "name", "aliases", "course", "region", "diet"] as const;
const PUZZLE_FIELDS = ["dish", "clues", "serving", "deliveryPrice", "homeCost", "funFact"] as const;

const MAX_CLUE_LENGTH = 140;
const MAX_FUN_FACT_LENGTH = 220;

type Obj = Record<string, unknown>;

function isObj(v: unknown): v is Obj {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function show(v: unknown): string {
  return typeof v === "string" ? `"${v}"` : JSON.stringify(v);
}

/** Edit distance, for "did you mean" suggestions. */
function distance(a: string, b: string): number {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

function closest(target: string, options: readonly string[]): string | undefined {
  let best: string | undefined;
  let bestD = Infinity;
  for (const o of options) {
    const d = distance(target.toLowerCase(), o.toLowerCase());
    if (d < bestD) {
      bestD = d;
      best = o;
    }
  }
  return bestD <= Math.max(2, Math.floor(target.length / 3)) ? best : undefined;
}

function unknownFields(o: Obj, allowed: readonly string[], label: string, errors: string[]) {
  for (const key of Object.keys(o)) {
    if (!allowed.includes(key)) {
      const guess = closest(key, allowed);
      errors.push(
        `${label}: unknown field "${key}".` +
          (guess ? ` Did you mean "${guess}"?` : "") +
          ` Allowed fields are: ${allowed.join(", ")}.`,
      );
    }
  }
}

function checkText(o: Obj, field: string, label: string, errors: string[]): string | undefined {
  const v = o[field];
  if (v === undefined) {
    errors.push(`${label}: "${field}" is missing.`);
    return undefined;
  }
  if (typeof v !== "string" || v.trim() === "") {
    errors.push(`${label}: "${field}" must be some text in quotes (found ${show(v)}).`);
    return undefined;
  }
  return v;
}

function checkChoice(
  o: Obj,
  field: string,
  allowed: readonly string[],
  label: string,
  errors: string[],
  where: string,
) {
  const v = checkText(o, field, label, errors);
  if (v === undefined) return;
  if (!allowed.includes(v)) {
    const guess = closest(v, allowed);
    errors.push(
      `${label}: "${field}" is "${v}", which isn't on the list.` +
        (guess ? ` Did you mean "${guess}"?` : "") +
        ` Allowed: ${allowed.join(", ")}. To add a new one, edit ${where}.`,
    );
  }
}

function checkWholeNumber(o: Obj, field: string, what: string, label: string, errors: string[]): number | undefined {
  const v = o[field];
  if (v === undefined) {
    errors.push(`${label}: "${field}" (${what}) is missing.`);
    return undefined;
  }
  if (typeof v !== "number" || !Number.isInteger(v) || v <= 0) {
    errors.push(
      `${label}: "${field}" (${what}) must be a whole number of ${site.currency} with no quotes or symbols, like 180 (found ${show(v)}).`,
    );
    return undefined;
  }
  return v;
}

/** Words from a dish name that a clue must not use. */
export function forbiddenWords(name: string): string[] {
  return words(name).filter((w) => !NAME_STOPWORDS.has(w));
}

/**
 * Returns a description of the leak if `clue` gives away the dish, or null.
 * Checks the full name, each full alias, and each word of the name
 * (including simple variations like plurals: see sameWord).
 */
export function findLeak(clue: string, name: string, aliases: string[]): string | null {
  const clueNorm = ` ${basicNormalize(clue)} `;
  if (clueNorm.includes(` ${basicNormalize(name)} `)) return "contains the dish name";
  for (const alias of aliases) {
    const a = basicNormalize(alias);
    if (a && clueNorm.includes(` ${a} `)) return `contains "${alias}", another name for the dish`;
  }
  const clueWords = words(clue);
  for (const fw of forbiddenWords(name)) {
    const hit = clueWords.find((cw) => sameWord(cw, fw));
    if (hit) {
      return hit === fw
        ? `contains "${hit}", a word from the dish name`
        : `contains "${hit}", which is too close to "${fw}" from the dish name`;
    }
  }
  return null;
}

export function validateContent(dishesRaw: unknown, puzzlesRaw: unknown): string[] {
  const errors: string[] = [];

  // ---------- dishes ----------
  if (!Array.isArray(dishesRaw)) {
    errors.push(`data/dishes.json must be a list that starts with [ and ends with ].`);
    return errors;
  }
  const dishById = new Map<string, { index: number; name: string; aliases: string[] }>();
  const nameOwner = new Map<string, { index: number; name: string }>();

  dishesRaw.forEach((d, i) => {
    const n = i + 1;
    if (!isObj(d)) {
      errors.push(`Dish ${n}: each dish must be written inside { curly braces }.`);
      return;
    }
    const name = typeof d.name === "string" ? d.name : undefined;
    const label = name ? `Dish ${n} ("${name}")` : `Dish ${n}`;
    unknownFields(d, DISH_FIELDS, label, errors);

    const id = checkText(d, "id", label, errors);
    if (id !== undefined && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
      errors.push(
        `${label}: id "${id}" should use only lowercase letters, numbers and dashes, like "pav-bhaji".`,
      );
    }
    checkText(d, "name", label, errors);

    let aliases: string[] = [];
    if (d.aliases === undefined) {
      errors.push(`${label}: "aliases" is missing. Use [] if the dish has no other names.`);
    } else if (!Array.isArray(d.aliases) || d.aliases.some((a) => typeof a !== "string" || !a.trim())) {
      errors.push(`${label}: "aliases" must be a list of names in quotes, like ["Paav Bhaji", "Pao Bhaji"], or [] for none.`);
    } else {
      aliases = d.aliases as string[];
    }

    checkChoice(d, "course", courses, label, errors, "src/config/categories.ts");
    checkChoice(d, "region", regions, label, errors, "src/config/categories.ts");
    checkChoice(d, "diet", diets, label, errors, "src/config/categories.ts");

    if (id !== undefined) {
      const prev = dishById.get(id);
      if (prev) {
        errors.push(
          `Dish ${prev.index} ("${prev.name}") and ${label} both use the id "${id}". Every dish needs its own id.`,
        );
      } else {
        dishById.set(id, { index: n, name: name ?? id, aliases });
      }
    }

    for (const term of [name, ...aliases]) {
      if (!term) continue;
      const key = basicNormalize(term);
      const owner = nameOwner.get(key);
      if (owner && owner.index !== n) {
        errors.push(
          `${label}: the name "${term}" is already used by dish ${owner.index} ("${owner.name}"). A name or alias can belong to only one dish.`,
        );
      } else if (!owner) {
        nameOwner.set(key, { index: n, name: name ?? term });
      }
    }
  });

  // ---------- puzzles ----------
  if (!Array.isArray(puzzlesRaw)) {
    errors.push(`data/puzzles.json must be a list that starts with [ and ends with ].`);
    return errors;
  }
  if (puzzlesRaw.length === 0) {
    errors.push(`data/puzzles.json has no puzzles. Add at least one.`);
  }
  const dishUsedIn = new Map<string, number>();
  const ids = [...dishById.keys()];

  puzzlesRaw.forEach((p, i) => {
    const n = i + 1;
    if (!isObj(p)) {
      errors.push(`Puzzle ${n}: each puzzle must be written inside { curly braces }.`);
      return;
    }
    const dishId = typeof p.dish === "string" ? p.dish : undefined;
    const dish = dishId ? dishById.get(dishId) : undefined;
    const label = dish ? `Puzzle ${n} ("${dish.name}")` : `Puzzle ${n}`;
    unknownFields(p, PUZZLE_FIELDS, label, errors);

    if (checkText(p, "dish", label, errors) !== undefined && dishId && !dish) {
      const guess = closest(dishId, ids);
      errors.push(
        `${label}: the dish "${dishId}" isn't in data/dishes.json.` +
          (guess ? ` Did you mean "${guess}"?` : " Add it to the dish list first, or check the spelling of its id."),
      );
    }
    if (dishId && dish) {
      const prev = dishUsedIn.get(dishId);
      if (prev) {
        errors.push(`Puzzles ${prev} and ${n} are both "${dish.name}". Each dish should be used only once.`);
      } else {
        dishUsedIn.set(dishId, n);
      }
    }

    const clues = p.clues;
    if (clues === undefined) {
      errors.push(`${label}: "clues" is missing.`);
    } else if (!Array.isArray(clues)) {
      errors.push(`${label}: "clues" must be a list of ${site.dishGuesses} clues in square brackets [ ].`);
    } else {
      if (clues.length !== site.dishGuesses) {
        errors.push(`${label}: has ${clues.length} clue${clues.length === 1 ? "" : "s"}; it needs exactly ${site.dishGuesses}.`);
      }
      clues.forEach((c, ci) => {
        const cl = `${label}: clue ${ci + 1}`;
        if (typeof c !== "string" || !c.trim()) {
          errors.push(`${cl} is empty or isn't text in quotes.`);
          return;
        }
        if (c.length > MAX_CLUE_LENGTH) {
          errors.push(`${cl} is ${c.length} characters long; keep it under ${MAX_CLUE_LENGTH} so it fits on the card.`);
        }
        if (dish) {
          const leak = findLeak(c, dish.name, dish.aliases);
          if (leak) errors.push(`${cl} ${leak}. Reword it so it doesn't give the answer away.`);
        }
      });
    }

    // Prices are required only while the price round is switched on (site.ts),
    // but are still checked whenever they're filled in.
    const has = (f: string) => site.priceRound || p[f] !== undefined;
    if (has("serving")) checkText(p, "serving", label, errors);
    const delivery = has("deliveryPrice")
      ? checkWholeNumber(p, "deliveryPrice", "the delivery price", label, errors)
      : undefined;
    const home = has("homeCost") ? checkWholeNumber(p, "homeCost", "the cost to cook at home", label, errors) : undefined;
    if (delivery !== undefined && home !== undefined && home > delivery) {
      errors.push(
        `${label}: the home cost (${site.currency}${home}) is higher than the delivery price (${site.currency}${delivery}). Are the two numbers swapped?`,
      );
    }
    const fact = checkText(p, "funFact", label, errors);
    if (fact && fact.length > MAX_FUN_FACT_LENGTH) {
      errors.push(`${label}: the fun fact is ${fact.length} characters long; keep it under ${MAX_FUN_FACT_LENGTH}.`);
    }
  });

  return errors;
}

/**
 * Parse a JSON file's text, turning syntax errors into a plain-language
 * message with the line number.
 */
export function parseJsonFile(text: string, fileName: string): { data?: unknown; error?: string } {
  try {
    return { data: JSON.parse(text) };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    const offset = findJsonErrorOffset(text);
    const line = offset === null ? undefined : text.slice(0, offset).split("\n").length;
    return {
      error:
        `${fileName} isn't valid JSON` +
        (line ? ` (the problem is on or just before line ${line})` : "") +
        `. Common causes: a missing comma between entries, an extra comma after the last entry in a list, or a missing quote mark. (Details: ${msg})`,
    };
  }
}

/**
 * Finds where a JSON text first goes wrong (as a character offset), so the
 * error can name a line. JSON.parse's own messages don't reliably say.
 */
export function findJsonErrorOffset(text: string): number | null {
  let i = 0;
  const fail = (): never => {
    throw i;
  };
  const ws = () => {
    while (i < text.length && /\s/.test(text[i])) i++;
  };
  const str = () => {
    i++; // opening quote
    while (i < text.length && text[i] !== '"') {
      if (text[i] === "\n") fail();
      i += text[i] === "\\" ? 2 : 1;
    }
    if (text[i] !== '"') fail();
    i++;
  };
  const value = (): void => {
    ws();
    const c = text[i];
    if (c === "{") {
      i++;
      ws();
      if (text[i] === "}") return void i++;
      for (;;) {
        ws();
        if (text[i] !== '"') fail();
        str();
        ws();
        if (text[i] !== ":") fail();
        i++;
        value();
        ws();
        if (text[i] === ",") { i++; continue; }
        if (text[i] === "}") return void i++;
        fail();
      }
    } else if (c === "[") {
      i++;
      ws();
      if (text[i] === "]") return void i++;
      for (;;) {
        value();
        ws();
        if (text[i] === ",") { i++; continue; }
        if (text[i] === "]") return void i++;
        fail();
      }
    } else if (c === '"') {
      str();
    } else {
      const m = /^(-?\d+(\.\d+)?([eE][+-]?\d+)?|true|false|null)/.exec(text.slice(i));
      if (!m) fail();
      i += m![0].length;
    }
  };
  try {
    value();
    ws();
    return i < text.length ? i : null;
  } catch (pos) {
    return typeof pos === "number" ? Math.min(pos, text.length) : null;
  }
}
