// =====================================================================
//  SITE SETTINGS: the game's identity and rules, all in one place.
//
//  To rename the game, change `name` below. That one line updates the
//  page title, the header, the share text, the app manifest, the
//  link-preview image and every message that mentions the name.
//
//  After editing, run `npm run build` to check everything still works.
// =====================================================================

export const site = {
  /** The game's name. Shown everywhere the game refers to itself. */
  name: "Broyani",

  /** One short line under the name: used in link previews and search results. */
  tagline: "Guess today's dish from its recipe, one clue at a time.",

  /**
   * The address where the game lives (no slash at the end). Used in share
   * text and link previews. If the address has a folder after the domain
   * (like GitHub Pages' "/my_game_site"), the build places the game in it.
   */
  siteUrl: "https://atif-rehman144.github.io/my_game_site",

  /**
   * Your GoatCounter code, for counting visits and finished games (see
   * EDITING.md). It's the first part of your GoatCounter address: for
   * "https://example.goatcounter.com" write "example". Leave it as "" to
   * count nothing. Only the live site counts; your own computer never does.
   */
  analyticsCode: "broyani",

  /**
   * Day 1 of the game, as YYYY-MM-DD. Puzzle #1 is played on this date,
   * puzzle #2 the day after, and so on, by each player's local clock.
   * Don't change this after launch, or everyone's puzzle number jumps.
   */
  launchDate: "2026-12-08",

  /** How many guesses the player gets for the dish (also the number of clue cards). */
  dishGuesses: 6,

  /**
   * The price round: after the dish, players guess what it costs to order.
   * true = on, false = off (the game ends after the dish). The prices in
   * data/puzzles.json are kept either way, so it can be switched back on.
   * The settings below up to `currency` only matter when it's on.
   */
  priceRound: false,

  /** How many tries the player gets for the price. */
  priceTries: 3,

  /** A price guess within this many percent of the real price counts as "spot on". */
  spotOnPercent: 10,

  /** A price guess within this many percent counts as "close". */
  closePercent: 25,

  /** The currency symbol shown before prices. */
  currency: "₹",

  /**
   * What the share button copies. Words in {curly braces} are filled in:
   *   {name}        the game's name
   *   {number}      today's puzzle number
   *   {dishEmoji}   the emoji row for the dish (see shareEmoji)
   *   {dishScore}   e.g. 3/6, or X/6 if not solved
   *   {url}         the siteUrl above
   * Use \n for a new line.
   */
  shareTemplate: "{name} #{number}\n{dishEmoji} {dishScore}\n{url}",

  /**
   * Used instead of shareTemplate when the price round is on. It can also use:
   *   {priceEmoji}  one emoji for how close the price guess got
   *   {priceResult} e.g. "spot on", "close" or "way off" (wording lives in copy.ts)
   *   {priceTries}  e.g. 2/3
   */
  shareTemplateWithPrice:
    "{name} #{number}\nDish {dishEmoji} {dishScore}\nPrice {priceEmoji} {priceResult} {priceTries}\n{url}",

  /** Emoji used in the share text. */
  shareEmoji: {
    /** Repeated once for every guess it took to solve the dish (3 guesses = three of these). */
    solved: "🔥",
    /** Shown instead when the dish wasn't solved. */
    notSolved: "🫠",
    /** Price round only: price guess landed within the spot-on range. */
    priceSpotOn: "🎯",
    /** Price guess landed within the close range. */
    priceClose: "👌",
    /** Price was never close. */
    priceOff: "💸",
  },
} as const;

export type SiteConfig = typeof site;
