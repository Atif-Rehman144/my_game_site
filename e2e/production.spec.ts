import { expect, test } from "@playwright/test";
import { copy } from "../src/config/copy";
import { site } from "../src/config/site";
import { puzzleNumberFor } from "../src/lib/date";

// Runs against the real production build (npm run build + preview).

// The live site loads GoatCounter's counter script. Tests never load the real
// one: this stand-in records what would be counted (see the last test).
test.beforeEach(async ({ page }) => {
  await page.route("https://gc.zgo.at/**", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: "window.goatcounter = Object.assign(window.goatcounter || {}, { count: function (v) { if (window.recordCount) window.recordCount(v); } });",
    }),
  );
});

test("the production build loads cleanly, ignores ?day= and serves its brand files", async ({ page, request }) => {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(m.text());
  });
  page.on("pageerror", (e) => problems.push(e.message));

  // Paths are relative (no leading slash) so they resolve inside the site's folder.
  await page.goto("./?day=9");
  await expect(page).toHaveTitle(copy.meta.pageTitle.replace("{name}", site.name));
  const today = puzzleNumberFor(new Date(), site.launchDate);
  await expect(page.getByLabel(copy.header.puzzleLabel.replace("{number}", String(today)))).toBeVisible();
  await expect(page.getByText(copy.devPreview.replace("{n}", "9"))).toHaveCount(0);
  await page.getByRole("button", { name: copy.howTo.start }).click();
  await expect(page.getByRole("combobox", { name: copy.dishRound.inputLabel })).toBeVisible();

  for (const path of ["manifest.webmanifest", "og-image.png", "favicon.svg", "icon-192.png", "apple-touch-icon.png"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
  // Every file the page itself links to (icons, manifest) must load too.
  for (const href of await page.locator("link[href]").evaluateAll((els) => els.map((e) => (e as HTMLLinkElement).href))) {
    if (href.startsWith("http://localhost")) expect((await request.get(href)).status(), href).toBe(200);
  }
  const manifest = await (await request.get("manifest.webmanifest")).json();
  expect(manifest.name).toBe(site.name);
  for (const icon of manifest.icons) {
    expect((await request.get(icon.src)).status(), icon.src).toBe(200);
  }
  expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toBe(`${site.siteUrl}/og-image.png`);
  expect(problems).toEqual([]);
});

// The live site counts finished games for the owner's GoatCounter dashboard.
test("the live site counts one finished game, and a refresh doesn't count it again", async ({ page }) => {
  test.skip(!site.analyticsCode, "analyticsCode is empty in site.ts, so nothing is counted");
  const counted: { path: string; event?: boolean }[] = [];
  await page.exposeFunction("recordCount", (v: { path: string; event?: boolean }) => counted.push(v));
  await page.goto("./");
  await expect(page.locator("script[data-goatcounter]")).toHaveAttribute("data-goatcounter", /goatcounter\.com\/count$/);
  await page.getByRole("button", { name: copy.howTo.start }).click();
  await expect.poll(() => page.evaluate(() => typeof window.goatcounter?.count)).toBe("function");

  for (let i = 1; i < site.dishGuesses; i++) await page.getByRole("button", { name: copy.dishRound.skip }).click();
  await page.getByRole("button", { name: copy.dishRound.skipLast }).click();
  await expect(page.getByRole("button", { name: copy.result.share })).toBeVisible();
  await expect.poll(() => counted.length).toBe(1);
  expect(counted[0]).toMatchObject({ path: "finished-lost", event: true });

  await page.reload();
  await expect(page.getByRole("button", { name: copy.result.share })).toBeVisible();
  await page.waitForTimeout(500);
  expect(counted).toHaveLength(1);
});
