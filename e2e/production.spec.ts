import { expect, test } from "@playwright/test";
import { copy } from "../src/config/copy";
import { site } from "../src/config/site";
import { puzzleNumberFor } from "../src/lib/date";

// Runs against the real production build (npm run build + preview).
test("the production build loads cleanly, ignores ?day= and serves its brand files", async ({ page, request }) => {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(m.text());
  });
  page.on("pageerror", (e) => problems.push(e.message));

  await page.goto("/?day=9");
  await expect(page).toHaveTitle(copy.meta.pageTitle.replace("{name}", site.name));
  const today = puzzleNumberFor(new Date(), site.launchDate);
  await expect(page.getByLabel(copy.header.puzzleLabel.replace("{number}", String(today)))).toBeVisible();
  await expect(page.getByText(copy.devPreview.replace("{n}", "9"))).toHaveCount(0);
  await page.getByRole("button", { name: copy.howTo.start }).click();
  await expect(page.getByRole("combobox", { name: copy.dishRound.inputLabel })).toBeVisible();

  for (const path of ["/manifest.webmanifest", "/og-image.png", "/favicon.svg", "/icon-192.png", "/apple-touch-icon.png"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
  const manifest = await (await request.get("/manifest.webmanifest")).json();
  expect(manifest.name).toBe(site.name);
  expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toBe(`${site.siteUrl}/og-image.png`);
  expect(problems).toEqual([]);
});
