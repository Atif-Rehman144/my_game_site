// =====================================================================
//  COPY: every word the player sees.
//
//  Edit the text between the quotes. Words in {curly braces} are filled
//  in by the game (for example {n} becomes a number), so keep those as
//  they are. {name} is always the game's name from site.ts.
// =====================================================================

export const copy = {
  /** The browser tab title and link-preview text. */
  meta: {
    pageTitle: "{name}: the daily dish puzzle",
    previewLabel: "A daily dish puzzle",
  },

  header: {
    help: "How to play",
    stats: "Your stats",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    puzzleLabel: "Puzzle {number}",
  },

  howTo: {
    title: "How to play",
    steps: [
      {
        title: "Read the recipe",
        body: "Each card is one step in cooking today's dish. The first card is face up.",
      },
      {
        title: "Guess the dish",
        body: "Pick a dish from the list. Every miss turns over the next card. You get {guesses} guesses.",
      },
    ],
    /** The third step: the first one is shown when the price round is off, the second when it's on. */
    finishStep: {
      title: "Share your score",
      body: "See the full recipe and a fun fact, then share how you did. Your score never gives the dish away.",
    },
    priceStep: {
      title: "Guess the price",
      body: "Then guess what one serving costs on a delivery app, and see how much cooking at home saves.",
    },
    footnote: "A new dish every day at midnight. Same dish for everyone.",
    start: "Start cooking",
  },

  sheet: {
    close: "Close",
  },

  clues: {
    /** One short label per clue card, in order. */
    steps: ["The base", "Into the pot", "First step", "The technique", "To finish", "On the plate"],
    cardLabel: "Clue {n} of {total}: {step}",
    hiddenLabel: "Clue {n}, still face down",
  },

  dishRound: {
    intro: "Guess today's dish from its recipe.",
    inputLabel: "Your guess",
    placeholder: "Which dish is cooking?",
    noMatches: "No dish called “{query}” on our list. Try another spelling.",
    alsoCalled: "also called {alias}",
    guess: "Guess",
    skip: "Skip to the next clue",
    skipLast: "Give up and reveal",
    guessesLeft: "{n} guesses left",
    guessesLeftOne: "Last guess",
    skipped: "Skipped",
    pickFromList: "Pick a dish from the list first.",
  },

  chips: {
    course: "Course",
    region: "Region",
    diet: "Diet",
    match: "match",
    noMatch: "no match",
    veg: "Veg",
    "non-veg": "Non-veg",
  },

  announce: {
    wrong: "Not {dish}. {chips}. Clue {n} is now face up.",
    skipped: "Skipped. Clue {n} is now face up.",
    won: "Correct, it's {dish}!",
    lost: "Out of guesses. Today's dish was {dish}.",
    chip: "{label} {value}: {result}",
  },

  dishDone: {
    wonTitle: "Got it!",
    wonLine: "You named it in {n} of {total}.",
    wonLineOne: "First guess. Impressive.",
    lostTitle: "Today's dish was",
    lostLine: "Better luck tomorrow. You can still play the price round.",
    next: "Now guess the price",
    recipe: "The full recipe",
  },

  priceRound: {
    title: "What does it cost to order?",
    body: "One serving from a delivery app, typical for a large Indian city.",
    serving: "One serving: {serving}",
    inputLabel: "Your price guess, in rupees",
    placeholder: "Your guess",
    guess: "Guess",
    triesLeft: "{n} tries left",
    triesLeftOne: "Last try",
    spotOn: "Spot on!",
    closeHigher: "Close, but go a bit higher",
    closeLower: "Close, but go a bit lower",
    tooLow: "Too low",
    tooHigh: "Too high",
    invalid: "Enter a price in whole rupees, between 1 and 99999.",
  },

  bill: {
    title: "The bill",
    home: "Cook it at home",
    delivery: "Order it in",
    perServing: "per serving",
    multiple: "You pay {x}× to have it delivered",
    multipleShort: "{x}×",
    yourGuess: "Your best guess: {price}",
    estimates: "Prices are typical estimates for a large Indian city.",
    next: "See your results",
  },

  result: {
    title: "Today's dish",
    funFact: "Did you know?",
    dishRow: "Dish",
    priceRow: "Price",
    dishSolved: "Named in {n} of {total}",
    dishNotSolved: "Not named",
    priceSpot: "Spot on, in {n} of {total}",
    priceClose: "Close",
    priceFar: "Way off",
    streak: "Day streak (best {best})",
    nextIn: "Next dish in",
    newReady: "A new dish is ready.",
    playNew: "Play it now",
    share: "Share result",
    copied: "Copied. Paste it anywhere to share.",
    copyFailed: "Couldn't copy automatically. Select the text below and copy it.",
    stats: "See all stats",
    shareTextLabel: "Your result, ready to copy",
  },

  /** Words used inside the share text (see shareTemplate in site.ts). */
  shareWords: {
    spot: "spot on",
    close: "close",
    far: "way off",
  },

  stats: {
    title: "Your stats",
    played: "Played",
    winRate: "Win %",
    streak: "Streak",
    bestStreak: "Best streak",
    distribution: "Guesses to name the dish",
    notSolved: "X",
    empty: "Finish today's dish to start your stats.",
  },

  /** Only shown while previewing with ?day=N on your own computer; players never see it. */
  devPreview: "Preview of puzzle {n}. Only visible on your computer.",

  /** Shown if something goes badly wrong while loading. */
  error: "Something went wrong loading today's dish. Refresh the page to try again.",
} as const;

/** Fill {placeholders} in a piece of copy. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m, key: string) => (key in values ? String(values[key]) : m));
}
