# Daily dish puzzle

A daily food-guessing web game. Each day, everyone gets the same dish. Players guess it
from six recipe cards that follow the cooking process. Then they guess what one serving
costs on a delivery app, and see how much cheaper it is to cook at home.

The game's name, tagline, web address and rules are set in
[src/config/site.ts](src/config/site.ts). This README avoids naming the game, so a rename
there is all it takes.

**Not a developer?** Read [EDITING.md](EDITING.md). It covers renaming the game, changing
colours and text, adding dishes and puzzles, and previewing a day before it goes live.

---

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install        # once, to download what the project needs
npm run dev        # starts the game at http://localhost:5173
```

To preview any day's puzzle, add `?day=N` to the address, for example
`http://localhost:5173/?day=14`. This only works with `npm run dev`. The live site
ignores it.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Runs the game locally with live reload. |
| `npm run build` | Type-checks, checks the content, and builds the site into `dist/`. |
| `npm run preview` | Serves the built `dist/` folder locally. |
| `npm run check-content` | Checks `data/dishes.json` and `data/puzzles.json` and explains any problem in plain language. |
| `npm run content-review` | Regenerates `CONTENT_REVIEW.md` (every puzzle, its date and prices). |
| `npm test` | Unit tests: dates, streaks, price feedback, search, content checks, share text, and a check that the game name only appears in `site.ts`. |
| `npm run test:e2e` | Playwright browser tests: full games at phone (360×740) and desktop (1280×800) sizes, in light and dark themes, plus a production-build smoke test. Screenshots go to `screenshots/`. |

The first time you run the browser tests, install their browser with
`npx playwright install chromium`.

## Adding puzzles

1. Make sure the dish exists in [data/dishes.json](data/dishes.json). If not, add it with
   an `id`, `name`, `aliases`, `course`, `region` and `diet`.
2. Add an entry at the **end** of [data/puzzles.json](data/puzzles.json) with the dish
   `id`, exactly six `clues` and a `funFact`. A `serving` description, `deliveryPrice`
   and `homeCost` are only required while the price round is on (`priceRound` in
   `site.ts`; it's off for now).
3. Run `npm run check-content`. It catches clues that give away the dish name, wrong clue
   counts, unknown dishes, prices written as text and similar mistakes, and names the
   entry each problem is in.

Puzzles are played in file order: the puzzle number is the number of days since
`launchDate` in `site.ts`, by the player's own clock. When the list runs out, it starts
again from the top. Once a puzzle has been played, don't reorder or remove it: that would
change which dish past and current days show. Add new ones at the end.

[EDITING.md](EDITING.md) has copy-paste examples.

## Deploying

The game is a fully static site with no server or database. Every build writes a
ready-to-upload `dist/` folder.

**GitHub Pages (set up):** `.github/workflows/deploy.yml` runs the unit tests and the
build on every push to `main`, then publishes `dist/`. One-time setup in the repository on
GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Pages needs a
public repository on a free GitHub plan. The site's folder (`/my_game_site/`) comes from
`siteUrl` in `src/config/site.ts`, so if the repository is renamed or a custom domain is
added, update `siteUrl` to match.

**Vercel:** import the repository. Vercel detects Vite and uses `npm run build`, with
`dist` as the output folder. No settings to change.

**Cloudflare Pages:** create a project from the repository with build command
`npm run build`, output directory `dist`, and environment variable `NODE_VERSION` set to
`22` or newer.

`siteUrl` in `src/config/site.ts` must be the real address, so share text and link
previews point to it. For Vercel or Cloudflare Pages, where the site sits at the root of
its domain, give it an address without a folder (e.g. `https://your-game.vercel.app`). If the content check fails, the build stops and nothing is
published, so a mistake in the data can't break the live game.

## How it's put together

```
src/config/      site.ts (identity & rules), theme.ts (colours & fonts),
                 copy.ts (all player-facing text), categories.ts (course/region/diet lists)
data/            dishes.json (autocomplete list), puzzles.json (one puzzle per day, in order)
src/lib/         game logic with no UI: dates, search, prices, stats, share text, content checks
src/components/  the screens and pieces of the interface
src/hooks/       game state, theme, keyboard-aware layout, countdown
build/           build plugin: page title, meta tags, manifest, icons and link-preview image
                 are generated from the config; content is checked before every build
tests/           unit tests (Vitest)
e2e/             browser tests (Playwright)
```

The stack is Vite, React, TypeScript and Tailwind CSS. Progress and stats are saved in the
browser's localStorage. There are no accounts, ads or payments. Visits and finished games
are counted with GoatCounter (no cookies, no personal data), set by `analyticsCode` in
`site.ts` and `src/lib/analytics.ts`; the live build only. A placeholder
component for a future "extra clue" reward is in
[src/components/RewardedClueSlot.tsx](src/components/RewardedClueSlot.tsx).
