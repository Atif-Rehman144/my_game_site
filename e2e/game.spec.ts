import { expect, test, type Page, type TestInfo } from "@playwright/test";
import { copy } from "../src/config/copy";
import { site } from "../src/config/site";
import { readFileSync } from "node:fs";

type Dish = { id: string; name: string; aliases: string[] };
type Puzzle = { dish: string; funFact: string };
const dishes: Dish[] = JSON.parse(readFileSync(new URL("../data/dishes.json", import.meta.url), "utf8"));
const puzzles: Puzzle[] = JSON.parse(readFileSync(new URL("../data/puzzles.json", import.meta.url), "utf8"));

const answerFor = (day: number) => dishes.find((d) => d.id === puzzles[(day - 1) % puzzles.length].dish)!;
const puzzleFor = (day: number) => puzzles[(day - 1) % puzzles.length];
/** Dishes that are definitely wrong for this day (and not too similar). */
const wrongFor = (day: number, n: number) =>
  dishes.filter((d) => d.id !== answerFor(day).id && !puzzles.some((p) => p.dish === d.id)).slice(10, 10 + n);

/** Fail the test on any console error or uncaught exception. */
function watchConsole(page: Page) {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(`${m.type()}: ${m.text()}`);
  });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  return problems;
}

async function shot(page: Page, info: TestInfo, name: string) {
  await page.screenshot({ path: `screenshots/${info.project.name}/${name}.png` });
}

async function open(page: Page, day: number) {
  // Use the copy-to-clipboard path everywhere so the "Copied" message can be checked.
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, "share", { value: undefined }));
  await page.goto(`/?day=${day}`);
}

async function dismissHelp(page: Page) {
  const dialog = page.getByRole("dialog", { name: copy.howTo.title });
  await expect(dialog).toBeVisible();
  await page.getByRole("button", { name: copy.howTo.start }).click();
  await expect(dialog).toBeHidden();
}

async function guess(page: Page, typed: string, pick: string) {
  const box = page.getByRole("combobox", { name: copy.dishRound.inputLabel });
  await box.fill(typed);
  await page.getByRole("option", { name: new RegExp(`^${pick.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`) }).first().click();
  await page.getByRole("button", { name: copy.dishRound.guess, exact: true }).click();
}

/** Clipboard text, with Windows CRLF line breaks turned back into plain ones. */
const readClipboard = async (page: Page) =>
  (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, "\n");
const cards = (page: Page) => page.getByRole("article");
/** Visible text, matched exactly (so the hidden screen-reader announcement doesn't count). */
const text = (page: Page, s: string, _opts?: unknown) => page.getByText(s, { exact: true });

// These tests play the game as it's set up in src/config/site.ts. With the
// price round switched off, the game ends on the results screen right after
// the dish; the price round's rules are covered by the unit tests.
const noPriceRound = async (page: Page) => {
  await expect(page.getByRole("heading", { name: copy.priceRound.title })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: copy.bill.title })).toHaveCount(0);
};

test("a full win: dish, results, share and stats", async ({ page }, info) => {
  const problems = watchConsole(page);
  const day = 1;
  const answer = answerFor(day);
  const puzzle = puzzleFor(day);
  await open(page, day);

  await expect(text(page, copy.howTo.finishStep.title)).toBeVisible();
  await expect(text(page, copy.howTo.priceStep.title)).toHaveCount(0);
  await shot(page, info, "01-how-to-play");
  await dismissHelp(page);
  await expect(cards(page)).toHaveCount(1);
  await expect(text(page, fill(copy.dishRound.guessesLeft, { n: 6 }))).toBeVisible();
  await shot(page, info, "02-dish-start");

  // Free text can't be submitted.
  await page.getByRole("combobox").fill("not a real dish");
  await expect(page.getByRole("button", { name: copy.dishRound.guess, exact: true })).toBeDisabled();
  await page.getByRole("combobox").press("Enter");
  await expect(text(page, copy.dishRound.pickFromList)).toBeVisible();

  const [w1, w2] = wrongFor(day, 2);
  await guess(page, w1.name, w1.name);
  await guess(page, w2.name, w2.name);
  await expect(cards(page)).toHaveCount(3);
  await expect(text(page, fill(copy.dishRound.guessesLeft, { n: 4 }))).toBeVisible();
  // Each wrong guess shows three comparison chips.
  await expect(page.getByRole("list", { name: new RegExp(`^${copy.chips.course}`) })).toHaveCount(2);

  // A dish already guessed can't be picked again.
  await page.getByRole("combobox").fill(w1.name);
  await expect(page.getByRole("option", { name: new RegExp(`^${w1.name}$`) })).toHaveCount(0);

  // Skip reveals the next clue.
  await page.getByRole("button", { name: copy.dishRound.skip }).click();
  await expect(cards(page)).toHaveCount(4);
  await shot(page, info, "03-dish-after-misses");

  // Search by an alias.
  const alias = answer.aliases[0] ?? answer.name;
  await page.getByRole("combobox").fill(alias.slice(0, Math.max(4, alias.length - 2)));
  await expect(page.getByRole("option", { name: new RegExp(`^${answer.name}`) })).toBeVisible();
  await shot(page, info, "04-autocomplete");
  await page.getByRole("option", { name: new RegExp(`^${answer.name}`) }).click();
  await page.getByRole("button", { name: copy.dishRound.guess, exact: true }).click();

  // Straight to the results: outcome, dish, fun fact, score, streak, countdown and the recipe.
  await expect(page.getByRole("heading", { name: answer.name, level: 2 })).toBeVisible();
  await expect(text(page, copy.dishDone.wonTitle)).toBeVisible();
  await expect(text(page, puzzle.funFact)).toBeVisible();
  await expect(text(page, fill(copy.result.dishSolved, { n: 4, total: 6 }))).toBeVisible();
  await expect(text(page, copy.result.nextIn)).toBeVisible();
  await expect(text(page, copy.result.priceRow)).toHaveCount(0);
  await expect(page.getByRole("heading", { name: copy.dishDone.recipe })).toBeAttached();
  await noPriceRound(page);
  // Focus moves to the share button, the one action on this screen.
  await expect(page.getByRole("button", { name: copy.result.share })).toBeFocused();
  await shot(page, info, "05-result-won");
  await page.getByRole("heading", { name: copy.dishDone.recipe }).scrollIntoViewIfNeeded();
  await shot(page, info, "06-result-recipe");

  await page.getByRole("button", { name: copy.result.share }).click();
  await expect(page.getByRole("status").filter({ hasText: copy.result.copied })).toBeVisible();
  await shot(page, info, "07-result-copied");
  const shared = await readClipboard(page);
  expect(shared).toBe(`${site.name} #${day}\n${site.shareEmoji.solved.repeat(4)} 4/6\n${site.siteUrl}`);
  expect(shared.toLowerCase()).not.toContain(answer.name.toLowerCase());

  await page.getByRole("button", { name: copy.result.stats }).click();
  const stats = page.getByRole("dialog", { name: copy.stats.title });
  await expect(stats).toBeVisible();
  await expect(stats.getByText(copy.stats.played)).toBeVisible();
  await shot(page, info, "08-stats");
  await page.keyboard.press("Escape");
  await expect(stats).toBeHidden();
  // Focus goes back to the button that opened the sheet.
  await expect(page.getByRole("button", { name: copy.result.stats })).toBeFocused();

  expect(problems).toEqual([]);
});

test("a loss goes straight to the results", async ({ page }, info) => {
  const problems = watchConsole(page);
  const day = 2;
  const answer = answerFor(day);
  await open(page, day);
  await dismissHelp(page);

  const wrong = wrongFor(day, 3);
  for (const w of wrong) await guess(page, w.name, w.name);
  for (let i = 0; i < 2; i++) await page.getByRole("button", { name: copy.dishRound.skip }).click();
  await expect(text(page, copy.dishRound.guessesLeftOne)).toBeVisible();
  await shot(page, info, "09-dish-last-guess");
  await page.getByRole("button", { name: copy.dishRound.skipLast }).click();

  await expect(text(page, copy.dishDone.lostTitle)).toBeVisible();
  await expect(page.getByRole("heading", { name: answer.name, level: 2 })).toBeVisible();
  await expect(text(page, copy.result.dishNotSolved)).toBeVisible();
  await noPriceRound(page);
  await shot(page, info, "10-result-lost");

  await page.getByRole("button", { name: copy.result.share }).click();
  const shared = await readClipboard(page);
  expect(shared).toContain(`${site.shareEmoji.notSolved} X/6`);
  expect(problems).toEqual([]);
});

test("a refresh mid-game restores it exactly", async ({ page }, info) => {
  const problems = watchConsole(page);
  const day = 3;
  await open(page, day);
  await dismissHelp(page);

  const [w1, w2] = wrongFor(day, 2);
  await guess(page, w1.name, w1.name);
  await page.getByRole("button", { name: copy.dishRound.skip }).click();
  await guess(page, w2.name, w2.name);
  await expect(cards(page)).toHaveCount(4);

  await page.reload();
  // No how-to sheet the second time, and the board is the same.
  await expect(page.getByRole("dialog", { name: copy.howTo.title })).toBeHidden();
  await expect(cards(page)).toHaveCount(4);
  await expect(text(page, w1.name, { exact: true })).toBeVisible();
  await expect(text(page, w2.name, { exact: true })).toBeVisible();
  await expect(text(page, copy.dishRound.skipped)).toBeVisible();
  await expect(text(page, fill(copy.dishRound.guessesLeft, { n: 3 }))).toBeVisible();
  await shot(page, info, "11-after-refresh");

  // A finished game stays finished after a refresh.
  await guess(page, answerFor(day).name, answerFor(day).name);
  await expect(text(page, copy.dishDone.wonTitle)).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: answerFor(day).name, level: 2 })).toBeVisible();
  await expect(text(page, fill(copy.result.dishSolved, { n: 4, total: 6 }))).toBeVisible();
  await expect(page.getByRole("button", { name: copy.result.share })).toBeVisible();
  expect(problems).toEqual([]);
});

test("the next day (via the dev preview) is a fresh puzzle and the streak carries on", async ({ page }, info) => {
  const problems = watchConsole(page);
  const play = async (day: number) => {
    await open(page, day);
    const answer = answerFor(day);
    await guess(page, answer.name, answer.name);
    await expect(page.getByRole("button", { name: copy.result.share })).toBeVisible();
  };

  await open(page, 4);
  await dismissHelp(page);
  await play(4);
  await expect(text(page, fill(copy.result.streak, { best: 1 }))).toBeVisible();

  await open(page, 5);
  await expect(page.getByLabel(fill(copy.header.puzzleLabel, { number: 5 }))).toBeVisible();
  await expect(text(page, fill(copy.devPreview, { n: 5 }))).toBeVisible();
  await expect(cards(page)).toHaveCount(1);
  await expect(text(page, fill(copy.dishRound.guessesLeft, { n: 6 }))).toBeVisible();
  await shot(page, info, "12-next-day");

  await play(5);
  await expect(text(page, fill(copy.result.streak, { best: 2 }))).toBeVisible();
  await page.getByRole("button", { name: copy.header.stats }).click();
  const stats = page.getByRole("dialog", { name: copy.stats.title });
  await expect(stats.getByText(copy.stats.played).locator("..")).toContainText("2");
  await shot(page, info, "13-stats-two-days");
  expect(problems).toEqual([]);
});

test("theme toggle and keyboard-only play", async ({ page }, info) => {
  const problems = watchConsole(page);
  await open(page, 6);
  await dismissHelp(page);
  const html = page.locator("html");
  const wasDark = await html.evaluate((el) => el.classList.contains("dark"));
  await page.getByRole("button", { name: wasDark ? copy.header.toLight : copy.header.toDark }).click();
  await expect(html).toHaveClass(wasDark ? /^(?!.*dark)/ : /dark/);
  await shot(page, info, "14-theme-toggled");
  await page.reload();
  await expect(html).toHaveClass(wasDark ? /^(?!.*dark)/ : /dark/);

  // Keyboard: type, arrow to an option, Enter to pick, Enter to guess.
  const answer = answerFor(6);
  const box = page.getByRole("combobox");
  await box.focus();
  await page.keyboard.type(answer.name.slice(0, 5));
  await expect(box).toHaveAttribute("aria-expanded", "true");
  const options = page.getByRole("option");
  const names = await options.allTextContents();
  const index = names.findIndex((n) => n.startsWith(answer.name));
  expect(index).toBeGreaterThanOrEqual(0);
  for (let i = 0; i < index; i++) await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(box).toHaveValue(answer.name);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: answer.name, level: 2 })).toBeVisible();
  // Focus moves to the next action.
  await expect(page.getByRole("button", { name: copy.result.share })).toBeFocused();
  expect(problems).toEqual([]);
});

function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));
}
