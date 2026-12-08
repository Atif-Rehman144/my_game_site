// Checks data/dishes.json and data/puzzles.json and prints any problems.
// Usage: npm run check-content
// (Optional: pass a different puzzles file path as the first argument.)
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseJsonFile, validateContent } from "../src/lib/validate";

const root = resolve(import.meta.dirname, "..");
const dishesPath = resolve(root, "data/dishes.json");
const puzzlesPath = process.argv[2] ? resolve(process.argv[2]) : resolve(root, "data/puzzles.json");

const dishes = parseJsonFile(readFileSync(dishesPath, "utf8"), "data/dishes.json");
const puzzles = parseJsonFile(readFileSync(puzzlesPath, "utf8"), "data/puzzles.json");
const errors = [dishes.error, puzzles.error].filter((e): e is string => !!e);
if (!errors.length) errors.push(...validateContent(dishes.data, puzzles.data));

if (errors.length) {
  console.error(`\nFound ${errors.length} problem${errors.length === 1 ? "" : "s"} in the game content:\n`);
  for (const e of errors) console.error(`  • ${e}`);
  console.error("");
  process.exit(1);
}
const count = (puzzles.data as unknown[]).length;
console.log(`Content looks good: ${(dishes.data as unknown[]).length} dishes, ${count} puzzles.`);
