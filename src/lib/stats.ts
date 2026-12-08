export interface Stats {
  played: number;
  wins: number;
  currentStreak: number;
  bestStreak: number;
  /** Puzzle number of the most recent win, to tell whether the streak is still alive. */
  lastWon: number | null;
  /** Wins by number of guesses: index 0 = solved in 1, ..., last index = not solved. */
  distribution: number[];
  /** Puzzle numbers already counted, so a puzzle is never counted twice. */
  counted: number[];
}

export function emptyStats(guesses: number): Stats {
  return {
    played: 0,
    wins: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastWon: null,
    distribution: Array(guesses + 1).fill(0),
    counted: [],
  };
}

/**
 * Add one finished puzzle to the stats. Winning on the day after the last
 * win extends the streak; any gap or loss resets it.
 */
export function recordResult(
  stats: Stats,
  puzzleNumber: number,
  won: boolean,
  guessesUsed: number,
  maxGuesses: number,
): Stats {
  if (stats.counted.includes(puzzleNumber)) return stats;
  const distribution = [...stats.distribution];
  while (distribution.length < maxGuesses + 1) distribution.push(0);
  const slot = won ? Math.min(Math.max(guessesUsed, 1), maxGuesses) - 1 : maxGuesses;
  distribution[slot] += 1;

  const currentStreak = won ? (stats.lastWon === puzzleNumber - 1 ? stats.currentStreak : 0) + 1 : 0;
  return {
    played: stats.played + 1,
    wins: stats.wins + (won ? 1 : 0),
    currentStreak,
    bestStreak: Math.max(stats.bestStreak, currentStreak),
    lastWon: won ? puzzleNumber : stats.lastWon,
    distribution,
    counted: [...stats.counted, puzzleNumber].slice(-500),
  };
}

/** The streak to show today: it drops to 0 if the player missed a day. */
export function visibleStreak(stats: Stats, todayNumber: number): number {
  if (stats.lastWon === null) return 0;
  return stats.lastWon >= todayNumber - 1 ? stats.currentStreak : 0;
}

export function winRate(stats: Stats): number {
  return stats.played ? Math.round((stats.wins / stats.played) * 100) : 0;
}

/** Accept stats loaded from storage only if they look right. */
export function sanitizeStats(raw: unknown, guesses: number): Stats {
  const base = emptyStats(guesses);
  if (typeof raw !== "object" || raw === null) return base;
  const r = raw as Partial<Stats>;
  const num = (v: unknown, d: number) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : d);
  return {
    played: num(r.played, 0),
    wins: num(r.wins, 0),
    currentStreak: num(r.currentStreak, 0),
    bestStreak: num(r.bestStreak, 0),
    lastWon: typeof r.lastWon === "number" ? r.lastWon : null,
    distribution: Array.isArray(r.distribution) ? r.distribution.map((v) => num(v, 0)) : base.distribution,
    counted: Array.isArray(r.counted) ? r.counted.filter((v): v is number => typeof v === "number") : [],
  };
}
