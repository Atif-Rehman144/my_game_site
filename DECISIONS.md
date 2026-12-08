# Decisions

## Machine setup (2026-12-08)

Environment: Windows 11 Home (10.0.26300), ARM64, PowerShell 5.1. Package manager: winget.

| Tool    | Status before setup | Action                                                        | Version now          |
|---------|---------------------|---------------------------------------------------------------|----------------------|
| Git     | Already installed   | None                                                          | 2.56.0.windows.4     |
| Node.js | Missing             | `winget install --id OpenJS.NodeJS.LTS -e` (arm64 MSI)        | v26.14.0 (LTS)       |
| npm     | Missing             | Ships with Node.js                                            | 11.21.3              |
| Java    | Not checked         | Not needed for this project                                   | n/a                  |

Notes:
- Node is installed at `C:\Program Files\nodejs`. Terminals that were already open before the install need to be restarted to pick up the new PATH.
- No global Git user.name/user.email was configured. A project-local identity (`git config --local`) was set for this repo only, using the GitHub account name `Atif-Rehman144`.
- Repo: local folder `d:\my_game` initialized on branch `main`, remote `origin` = https://github.com/Atif-Rehman144/my_game_site.git (private; was empty at setup). GitHub auth is handled by Git Credential Manager.
- Playwright's Chromium (`npx playwright install chromium`) will be installed when testing begins and recorded here.
- Playwright's Chromium was installed with `npx playwright install chromium` on 2026-12-08.
- Node is not on the PATH of the bash shell used for automation; commands were run with `C:\Program Files\nodejs` added to PATH. Normal terminals opened after the install are unaffected.

## Product and technical decisions (2026-12-08)

Each entry: what was decided, and why. The game's name is deliberately not written here (see "Naming" below).

### Stack and structure
- **Vite 8 + React 19 + TypeScript 7 + Tailwind CSS 3.4.** Tailwind 3 rather than 4 because its JavaScript config can read colours straight from `src/config/theme.ts`, so there is exactly one place for colours. Tailwind's default palette is switched off, so components can only use theme tokens.
- **One build plugin (`build/brandPlugin.ts`) generates everything brand-related** from the config at build time: page title, meta and Open Graph tags, web manifest, favicon, app icons and the 1200×630 link-preview image (drawn with satori + resvg). Renaming or recolouring therefore needs no image editing. In development, the same files are served on the fly.
- **Content is checked before every build.** `npm run build` runs the plain-language content check first, then the type-check, then Vite. A broken JSON file gets a friendly message with a line number instead of a compiler error. The Vite plugin runs the same check again, and also shows problems on screen during `npm run dev`.
- **Extra config file: `src/config/categories.ts`** holds the allowed course, region and diet values, so typos like "Narth Indian" are caught and the error says where to add a genuinely new region.
- **Imports in files that the build configuration loads use explicit `.ts` extensions**, to keep Vite 8 from printing a warning on every run.
- **`npm test` runs Vitest through `scripts/run-unit-tests.mjs`.** On Windows, starting Vitest from a folder spelled with a lowercase drive letter (`d:\my_game`, which is how VS Code opens this project) makes it load its own runner twice, and every test file crashes with "Cannot read properties of undefined (reading 'config')". The launcher restarts Vitest from the correctly cased path. This was confirmed by running the same command from `d:\` (crash every time) and `D:\` (passes), and, with the launcher, from both (passes). Vitest also uses the "forks" pool and its own `vitest.config.ts` and cache folder, separate from the dev server.

### Naming
- The name lives only in `site.ts`. Storage keys use a neutral `dailydish:` prefix, so a rename doesn't wipe players' stats and streaks. `package.json` is named `daily-dish-game` for the same reason.
- The name-literal test scans all source, config and docs. It allows `site.ts`, `CLAUDE.md` (the owner's own notes), and `data/*.json` plus `CONTENT_REVIEW.md`, which is generated from them. Real dishes can contain the word (for example, there is a well-known lentil dish named after the tempering technique). Page and preview wording ("the daily dish puzzle") lives in `copy.ts`.
- `siteUrl` is a placeholder (`*.example.com`) until a real domain exists.

### Game rules and data
- **Puzzles refer to dishes by `id`**, as specified. Names stay free to change; the checker suggests the closest id when one is misspelt.
- **Added a `serving` field to puzzles** ("1 plate of 6", "2 pieces with chutney"). Without it, "one serving" of momos, idli or rasgulla is ambiguous and the price round would feel unfair.
- **The dish list has 311 entries, not about 250.** More near-misses (veg/chicken/mutton biryani, several dosas) make the autocomplete feel complete, and the comparison chips more useful.
- **A skip uses up a guess**, per "each wrong guess or skip reveals the next. 6 guesses total". On the last guess the skip button reads "Give up and reveal".
- **Diet:** "non-veg" means meat, poultry, fish or seafood, or egg as the star ingredient (omelette, egg curry, French toast). Desserts and bakes with egg as a minor ingredient (brownie, tiramisu) are "veg". This matches how most Indian menus label them.
- **The leak check goes beyond exact words.** It also catches plurals and longer or shorter forms of words of 4+ letters ("roll"/"rolled", "tandoori"/"tandoor") and full alias phrases. Single words that only appear in aliases are allowed, because aliases include generic words like "steamed".
- **Generic protein words in dish names are banned in clues too** (the rule says "words from it"). So clues for "Butter Chicken" say "boneless meat" and "murgh". After review, "makhan" (Hindi for butter) was removed from that puzzle's clues as too direct.
- **Each dish can be used in only one puzzle**, and the checker enforces it.
- **The price round always ends with the bill.** "Spot on" ends it early. The share line shows the best band reached and the tries used (X/3 if never spot on).
- **Share format:** `{name} #{n}` / `Dish 🔥🔥🔥 3/6` (one emoji per guess used, or 🫠 X/6) / `Price 🎯 spot on 2/3` / url. It is fully editable in `site.ts`.
- **Stats count when the dish round ends**, not after the price round, so a player who leaves mid-price still keeps their streak. Each puzzle number is counted at most once. A streak shows as 0 once a day has been missed.
- **The dev override is `?day=N` only under `import.meta.env.DEV`**, so production builds strip it out. The production smoke test confirms it is ignored. A yellow "preview" strip shows when it's active.
- **Puzzle number before launch day is #1**, and after the list ends it loops back to the first puzzle.
- **All puzzles ship in the JavaScript bundle**, so a determined player could read future answers in the source. That is acceptable for a free static game with no backend. The fix would need a server or per-day files.

### Content
- Puzzle clues were drafted in three batches in parallel, then every clue was reviewed by hand. Three fixes followed the review: the "makhan" hint, a repeated "Moti Mahal" fun fact (Tandoori Chicken now has a different fact), and a clue that used the game's name as a cooking word (now "tempering").
- Mix: 48 Indian (all regions, including one Indo-Chinese) and 12 global dishes, which is exactly four in five. Prices are estimates, flagged as such in `CONTENT_REVIEW.md` along with the facts least certain.
- Swapped out of the puzzle list during planning: Payasam (too close to Kheer) and Curd Rice (both words of its name are its main ingredients, so clue 1 couldn't be written fairly). Uttapam and Chettinad Chicken took their places.

### Design
- **Direction:** a recipe box. Paper background with a faint grain, real index-card details (blue ruled lines that the clue text sits on, and a red header rule), chilli red for the single primary button, turmeric for "close" and focus rings, curry-leaf green for matches.
- **Type:** Young Serif (warm, old-style, recipe-card feel) for headings and clue text, and Atkinson Hyperlegible Next for interface text (very readable on small screens). Fraunces and DM Sans were tried first and dropped as overused. Numbers in stat boxes use the sans, because Young Serif's old-style "1" reads like "I".
- **Signature details:** guesses left are a row of six chillies that burn out as they're used. Face-down cards show their step name ("The technique"), so a first-time player sees the six-step recipe structure at once. The bill ends with a rubber-stamp "4.5×", the one big animated moment. Everything else uses short, functional motion only (a card turning over, rows sliding in).
- **No Wordle-style tiles or green/yellow grid.** Feedback is chips with ✓/✗ icons and words, so colour is never the only signal. A wrong guess is struck through.
- **Theme:** follows the system setting until the toggle is used; after that the choice is remembered. An inline script applies it before first paint, so there is no flash.
- **Phone keyboard:** the app is sized to the *visible* viewport (`visualViewport`), with `interactive-widget=resizes-content` for Android Chrome. After each guess, the newest guess's feedback and the newest clue are scrolled into view. On short screens, the suggestion list is capped at about three rows and the skip link hides while typing.
- **Sharing:** on touch devices it uses the native share sheet; elsewhere it copies to the clipboard and shows "Copied", with an old-style copy fallback and, as a last resort, a selectable text box.
- **Sheets are native `<dialog>` elements.** They trap focus, close on Escape or a tap outside, and return focus to the button that opened them. The how-to sheet opens automatically on a first visit only.
- **The rewarded "extra clue" placeholder** is `src/components/RewardedClueSlot.tsx`. It sits above the guess box in the dish round and renders nothing.

## Publishing on GitHub Pages (2026-12-08)
- **Host:** GitHub Pages, via a GitHub Actions workflow (`.github/workflows/deploy.yml`), because the code already lives in a GitHub repository. Each push to `main` runs the unit tests and the build (which includes the content check) before publishing, so broken content never goes live. The slower browser tests stay local.
- **Sub-folder:** Pages serves the site at `/my_game_site/`, not at the root. Rather than a second setting, the build reads the folder from `siteUrl` in `site.ts`, so the address and the folder can't drift apart. Moving to a custom domain means changing that one line. The dev server stays at `/`, so the `?day=N` tests are unchanged, while `vite preview` uses the folder so the production test checks exactly what Pages serves.
- **Manifest paths are relative** (`icon-192.png`, `start_url: "./"`), so they work in any folder.
- **Node 22 on GitHub's servers**, the oldest version the README supports, so the published build proves that minimum works.

## Renamed (2026-12-08)
- The owner picked a new name: a play on "biryani" with an intentional "bro" (see `name` in `site.ts`). A web search found no other game using it, unlike "Foodle", which several Wordle-style games already use. It was a one-line change in `site.ts`; the logo (a tempering ladle) and the wording were left as they were.

## Price round switched off (2026-12-08)
- The owner asked to drop the price round "for now". Rather than delete it, it's behind one setting, `priceRound` in `site.ts` (now `false`), so it can come back with a one-word change. The price data in `puzzles.json` is kept.
- **Without it, the game ends on the results screen straight after the dish.** A separate "Got it!" screen followed by a results screen would be two taps with little new on the second, so the results screen took over what the reveal screen had: "Got it!" / "Today's dish was", the dish's facts and the full recipe (below the stats, so the share button and fun fact stay first).
- **Share text** is now dish-only (`shareTemplate`); the old three-line version lives on as `shareTemplateWithPrice`, used automatically while the round is on.
- **How-to sheet:** the third step is "Share your score" with the round off, "Guess the price" with it on.
- **Content check:** `serving`, `deliveryPrice` and `homeCost` are required only while the round is on, but still checked when filled in.
- **Tests:** the browser tests play the game as configured (no price round) and check no price screen appears. The price round's rules stay covered by unit tests, which run with the round on.
- The test that required exactly 60 puzzles now requires at least 30, so adding or retiring puzzles doesn't break it.

## Visitor counting (2026-12-08)
- The original brief left analytics out; the owner later asked to see how many people visit and play, and set up GoatCounter. It's cookie-free and stores no personal data, so no consent banner is needed.
- **One setting**, `analyticsCode` in `site.ts`, holds the GoatCounter code (a pasted address is accepted too). Empty means no counting. The script is added to the page only in the production build, so the dev server never loads it, and GoatCounter's own script refuses to count on localhost, so `npm run preview` doesn't count either.
- **"Finished" is an event**, sent from the guess that ends the dish round, as `finished-won` or `finished-lost`. Sending it from the action rather than from "the game is over" means a refresh or a revisit never counts twice. With the price round on, a finish still means the end of the dish round, because that's when stats and streaks are recorded too.
- **Tests never load the real counter.** The production tests swap in a stand-in that records the calls, and check that exactly one event is sent and a refresh adds none.
