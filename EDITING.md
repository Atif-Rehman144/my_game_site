# Editing the game

This guide is for changing the game without being a developer. Every change below is
an edit to one text file. Each section shows exactly what to copy and where to paste it.

## Before you start

- Open the project folder in a text editor. [VS Code](https://code.visualstudio.com) is a
  good free choice: it colours the files and points out missing commas.
- Start the game on your computer by opening a terminal in the project folder and running:

  ```
  npm run dev
  ```

  Then open the address it prints (usually http://localhost:5173). The page updates
  by itself each time you save a file.
- After any content change, run the content check:

  ```
  npm run check-content
  ```

  It either says `Content looks good` or lists each problem in plain words, for example:

  ```
  • Puzzle 14 ("Idli"): clue 3 contains "idli", a word from the dish name. Reword it so it doesn't give the answer away.
  ```

  The same check runs before every build. If it finds a problem, the build stops and the
  live game stays as it was, so a typo can't break the game for players.

### Three rules for the data files

The `.json` files are picky about punctuation:

1. Text goes in **straight double quotes**: `"Pav Bhaji"`, not `'Pav Bhaji'` or `“Pav Bhaji”`.
2. Entries in a list are separated by **commas**, and the **last entry has no comma** after it.
3. Numbers (prices) have **no quotes and no ₹ sign**: `180`, not `"180"` or `"₹180"`.

If you break one of these, the check tells you which line to look at.

---

## Rename the game

Open `src/config/site.ts` and change the `name` line:

```ts
  name: "Your New Name",
```

That single line renames the game everywhere: the header, the browser tab, the share
text, the home-screen app name and the link-preview image. You can change the
`tagline` (the one-line description in link previews) the same way.

The game's web address is set here too:

```ts
  siteUrl: "https://www.example.com",
```

Right now it's the GitHub Pages address. If you ever move the game (a new repository
name, or your own domain), change this line to the new address, or the page will load
blank there.

Saved progress and stats don't depend on the name, so renaming never wipes players'
streaks.

## Change colours or fonts

Open `src/config/theme.ts`. Each colour has a **light** and a **dark** version (for phones
in dark mode), written as hex codes. For example, the main button colour:

```ts
  chilli: { light: "#BF3420", dark: "#F07A62" },
```

Change the codes and save. Any colour picker gives hex codes; search "hex colour picker".
Keep text colours clearly darker (in light mode) or lighter (in dark mode) than the
background behind them, so everything stays easy to read.

Fonts are at the bottom of the same file. To use a different one, ask a developer: the
font files also need installing.

## Change any wording

Every word the player sees is in `src/config/copy.ts`. Find the text and change what's
between the quotes:

```ts
    start: "Start cooking",
```

could become

```ts
    start: "Let's go",
```

Some text has words in `{curly braces}`, like `"{n} guesses left"`. The game fills these
in, so keep them as they are.

The share text and its emoji are in `src/config/site.ts` (`shareTemplate` and
`shareEmoji`). `shareTemplateWithPrice` is used instead while the price round is on.

## Add a dish to the guess list

Players can only guess dishes that are in `data/dishes.json`. To add one, copy this block
and paste it just before the final `]` at the end of the file. Put a comma after the `}`
of the entry before it:

```json
  {
    "id": "paneer-pasanda",
    "name": "Paneer Pasanda",
    "aliases": ["Paneer Pasinda", "Pasanda"],
    "course": "main course",
    "region": "North Indian",
    "diet": "veg"
  }
```

- **id**: a short unique code in lowercase with dashes. Puzzles refer to dishes by this.
- **name**: how the dish appears in the list.
- **aliases**: other names and spellings players might type. Use `[]` if there are none.
  (Small spelling differences like *paneer/panir* or *paav/pav* are already handled.)
- **course**, **region**, **diet**: these drive the match / no-match chips. Allowed values
  are listed in `src/config/categories.ts`. To use a new region, add it there first.

## Add a puzzle

Puzzles are in `data/puzzles.json` and are played **in the order they appear**: the first
entry on launch day, the second the next day, and so on. Add new puzzles **at the end**.
Copy this block, paste it before the final `]`, and add a comma after the previous
entry's `}`:

```json
  {
    "dish": "paneer-pasanda",
    "clues": [
      "Cottage cheese, cream and cashews.",
      "Then: onions, ginger, garlic, almonds, green cardamom, mace and a pinch of saffron.",
      "Slice the cheese into thick squares and slit each one like a pocket.",
      "Stuff each pocket with a nutty filling, then shallow-fry until golden.",
      "Simmer gently in a pale, creamy onion-cashew gravy scented with cardamom.",
      "A rich Mughlai party curry, eaten with naan or sheermal."
    ],
    "serving": "1 portion of curry, no bread or rice",
    "deliveryPrice": 320,
    "homeCost": 90,
    "funFact": "Pasanda comes from a word for 'favourite', first used for prime cuts of meat at the Mughal court."
  }
```

**The six clues follow the cooking process, in this order:**

1. Three base ingredients
2. More ingredients
3. The first cooking step
4. The key technique
5. The finishing step
6. How it's served (almost a giveaway)

**Clues must never contain the dish name or any word from it.** For "Paneer Pasanda",
"paneer" can't appear, so the example says "cottage cheese". The check also catches
plurals and longer forms (for "Kathi Roll", "rolled" is caught too). The dish must
already be in `dishes.json`, and each dish can only be used in one puzzle.

`funFact` appears on the results screen and can mention the dish name.

`serving`, `deliveryPrice` and `homeCost` are for the price round, which is switched off
right now (see below). While it's off you can leave those three lines out of new puzzles.
Filling them in anyway means the puzzle is ready if you switch the round back on.

## Turn the price round on or off

After the dish, the game can ask players to guess what one serving costs on a delivery
app, then show how much cooking at home saves. It's off at the moment. In
`src/config/site.ts`, change:

```ts
  priceRound: false,
```

to `true` to switch it on, or back to `false` to switch it off. With it on, every puzzle
needs `serving`, `deliveryPrice` and `homeCost` (the check will list any that are
missing), and the how-to-play sheet's third step becomes "Guess the price".

## Change a price

Find the puzzle in `data/puzzles.json` and change the numbers:

```json
    "deliveryPrice": 200,
    "homeCost": 45,
```

`deliveryPrice` is the typical delivery-app price for one serving. `homeCost` is what the
same serving costs to cook at home. Both are whole rupees with no quotes. The game shows
how many times more delivery costs (here 200 ÷ 45 = 4.4×).

[CONTENT_REVIEW.md](CONTENT_REVIEW.md) lists every puzzle with its date and prices. After
editing, refresh it with `npm run content-review`.

## Reorder puzzles

Cut a whole puzzle block (from its `{` to its `}` plus the comma) and paste it somewhere
else in the list. Check the commas afterwards: one between entries, none after the last.

**Once the game is live, only reorder puzzles that haven't been played yet.** Moving or
deleting a puzzle that has already been played changes which dish is shown for that day
and every later day, which would confuse players mid-streak. Add, remove or reorder only
**future** puzzles: those whose dates in CONTENT_REVIEW.md haven't arrived yet.

## Preview a day's puzzle before it goes live

1. Run `npm run dev`.
2. Open the game with `?day=` and the puzzle number at the end of the address:

   ```
   http://localhost:5173/?day=14
   ```

   A yellow strip at the top confirms it's a preview. To find which number a date has,
   look up the date in [CONTENT_REVIEW.md](CONTENT_REVIEW.md).

This only works on your computer (`npm run dev`). On the live site, `?day=` is ignored,
so players can't skip ahead.

Your previews save progress in your browser like real games. To start a preview over,
open the page in a private/incognito window.

## Change the game rules

These are in `src/config/site.ts`:

| Setting | What it means |
|---|---|
| `dishGuesses` | Guesses for the dish. Also the number of clue cards, so every puzzle needs exactly this many clues (the check enforces it). If you change it, change the card labels in `copy.ts` (`clues.steps`) to match. |
| `priceRound` | `true` to play the price round after the dish, `false` to end with the dish. |
| `priceTries` | Tries for the price. |
| `spotOnPercent` | How close (in %) a price guess must be to count as "spot on". |
| `closePercent` | How close (in %) counts as "close". |
| `currency` | The symbol shown before prices. |
| `launchDate` | The date of puzzle #1. **Don't change this after launch**, or every player's puzzle number shifts. |

## See how many people play

Visits and finished games are counted on your GoatCounter dashboard
(`https://<your code>.goatcounter.com`). The code is set in `src/config/site.ts`:

```ts
  analyticsCode: "example",
```

Use the first part of your GoatCounter address (for `example.goatcounter.com`, write
`example`). Pasting the whole address works too. To stop counting, set it to `""`.

What the dashboard shows:

- **Visits:** the site's own page (`/my_game_site/`) counts people opening the game.
- **finished-won:** games where the player named the dish.
- **finished-lost:** games where the player ran out of guesses.

Add the two `finished` numbers together for everyone who finished. Each player counts once
per day on each device: refreshing the page doesn't count again.

Only the live site counts. Your own computer (`npm run dev` or `npm run preview`) and the
tests never do. To stop counting your own visits to the live site, open it once with
`#toggle-goatcounter` added to the end of the address, on each browser you use.

GoatCounter uses no cookies and doesn't track individual people, so players don't need a
cookie pop-up.

## Publish your changes

After editing, check that everything still works:

```
npm run check-content
npm run build
```

If both succeed, send your changes to GitHub (commit and push). That publishes them
automatically: GitHub runs the same checks, and if they pass, the live game updates
within a couple of minutes. You can watch it on the repository's **Actions** tab. A red ✗
there means a check failed and the live game was left unchanged; open it to see the
message. (Other ways to publish are under "Deploying" in [README.md](README.md).)
