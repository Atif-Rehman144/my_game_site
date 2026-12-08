// Writes CONTENT_REVIEW.md: every puzzle with its date, serving and prices,
// so they can be checked by hand. Run: npm run content-review
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { site } from "../src/config/site.ts";
import { isoDayNumber } from "../src/lib/date.ts";
import { priceMultiple } from "../src/lib/price.ts";
import type { Dish, Puzzle } from "../src/lib/types.ts";

const root = resolve(import.meta.dirname, "..");
const dishes: Dish[] = JSON.parse(readFileSync(resolve(root, "data/dishes.json"), "utf8"));
const puzzles: Puzzle[] = JSON.parse(readFileSync(resolve(root, "data/puzzles.json"), "utf8"));
const byId = new Map(dishes.map((d) => [d.id, d]));
const money = (n: number) => `${site.currency}${n}`;

// Facts the writer was least sure of. Worth a quick check before launch.
const factNotes: Record<string, string> = {
  "chole-bhature": "Fun fact: Sita Ram Diwan Chand's founding date (about 1950) is from memory.",
  "chicken-momos": "Fun fact: the origin of the word \"momo\" is commonly claimed, not settled.",
  "pad-thai": "Fun fact: sources date the government promotion between the late 1930s and the 1940s.",
  idli: "Fun fact: the Indonesian \"kedli\" theory is K.T. Achaya's suggestion; origin is debated (the fact says so).",
  "aloo-paratha": "Fun fact: \"since the 1870s\" for Paranthe Wali Gali is the commonly quoted date.",
  dhokla: "Clues describe the besan version (strictly khaman), which most city shops sell; the fun fact says so.",
  "misal-pav": "Fun fact: Aaswad's 2015 London (Foodie Hub) award is from memory.",
  "malabar-parotta": "Fun fact: the 2020 GST ruling and #HandsOffPorotta are from memory.",
  "litti-chokha": "Fun fact: the 1857 link is folklore (hedged as \"said to\").",
  tacos: "Fun fact: the miners' explosive-charge origin is one scholar's theory (hedged).",
  "gobi-manchurian": "Fun fact: the Nelson Wang story is about the original chicken version.",
  "chicken-65": "Fun fact: Buhari Hotel 1965 is the most common of several origin stories.",
  upma: "Fun fact: \"uppu maavu\" is a popular explanation, not an established one.",
  "bisi-bele-bath": "Fun fact: the Mysore Palace origin is commonly told but undocumented.",
  "mysore-pak": "Fun fact: the Kakasura Madappa story is the traditional account.",
  tiramisu: "Fun fact: the Le Beccherie credit is disputed by other places.",
  "rogan-josh": "Fun fact: the Persian meaning of the name is common but disputed. Clues follow the onion-free Kashmiri Pandit style.",
  lassi: "Fun fact: the salted-lassi preference is a general observation.",
  uttapam: "Clue 5 says \"flip once\"; some cooks cover and cook one side only.",
};

const launch = isoDayNumber(site.launchDate);
const date = (i: number) =>
  new Date((launch + i) * 86_400_000).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const lines: string[] = [];
lines.push("# Content review: puzzles and prices");
lines.push("");
lines.push(
  "**All prices are estimates** written without live price data. They aim at a typical delivery-app price",
  "(Swiggy/Zomato style, before delivery fees and discounts) and a typical home cost for the same serving",
  "in a large Indian city such as Bengaluru, Mumbai or Delhi, using everyday market prices for ingredients",
  "and cooking fuel. Please check them against current apps before launch and edit `data/puzzles.json`.",
);
lines.push("");
lines.push(
  `This file is generated from the data files. After editing puzzles, run \`npm run content-review\` to refresh it.`,
  `Dates assume the launch date in \`src/config/site.ts\` (${site.launchDate}); after puzzle ${puzzles.length} the list starts again from puzzle 1.`,
);
lines.push("");
lines.push("| # | Goes live | Dish | Region | One serving | Delivery | Home | Multiple |");
lines.push("|---|---|---|---|---|---|---|---|");
puzzles.forEach((p, i) => {
  const d = byId.get(p.dish);
  // Prices are optional while the price round is off.
  const priced = p.deliveryPrice !== undefined && p.homeCost !== undefined;
  const prices = priced
    ? `${money(p.deliveryPrice)} | ${money(p.homeCost)} | ${priceMultiple(p.deliveryPrice, p.homeCost)}×`
    : "not set | not set | –";
  lines.push(`| ${i + 1} | ${date(i)} | ${d?.name ?? p.dish} | ${d?.region ?? "?"} | ${p.serving ?? "not set"} | ${prices} |`);
});
lines.push("");
const indian = puzzles.filter((p) => /Indian|Indo-Chinese/.test(byId.get(p.dish)?.region ?? "")).length;
lines.push(`**Mix:** ${indian} Indian (including Indo-Chinese) and ${puzzles.length - indian} global dishes.`);
lines.push("");
lines.push("## Facts worth a second look");
lines.push("");
lines.push(
  "Clues and fun facts were written from general knowledge, not looked up. Uncertain claims are worded",
  "with \"is said to\" or \"often credited\". These are the ones least certain:",
);
lines.push("");
puzzles.forEach((p, i) => {
  const note = factNotes[p.dish];
  if (note) lines.push(`- **Puzzle ${i + 1} (${byId.get(p.dish)?.name ?? p.dish}):** ${note}`);
});
lines.push("");
lines.push("## All clues");
lines.push("");
puzzles.forEach((p, i) => {
  lines.push(`### ${i + 1}. ${byId.get(p.dish)?.name ?? p.dish}`);
  lines.push("");
  p.clues.forEach((c, ci) => lines.push(`${ci + 1}. ${c}`));
  lines.push("");
  lines.push(`*Fun fact:* ${p.funFact}`);
  lines.push("");
});

writeFileSync(resolve(root, "CONTENT_REVIEW.md"), lines.join("\n"));
console.log(`Wrote CONTENT_REVIEW.md (${puzzles.length} puzzles).`);
