// Keys used to save progress in the browser. They deliberately don't
// include the game's name, so renaming the game keeps everyone's stats.
export const STORAGE_KEYS = {
  game: "dailydish:game",
  stats: "dailydish:stats",
  theme: "dailydish:theme",
  seenHelp: "dailydish:seen-help",
} as const;
