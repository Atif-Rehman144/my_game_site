const DAY_MS = 86_400_000;

/** Whole days since 1970-01-01 for the calendar date the player sees on their own clock. */
export function localDayNumber(date: Date): number {
  return Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS);
}

/** Whole days since 1970-01-01 for a "YYYY-MM-DD" date. */
export function isoDayNumber(iso: string): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) throw new Error(`launchDate must look like 2026-12-08, got "${iso}"`);
  return Math.round(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / DAY_MS);
}

/** Puzzle #1 is played on the launch date, #2 the next day, and so on. Before launch it's #1. */
export function puzzleNumberFor(now: Date, launchDate: string): number {
  return Math.max(1, localDayNumber(now) - isoDayNumber(launchDate) + 1);
}

/** Which entry of puzzles.json to play: loops back to the start when the list runs out. */
export function puzzleIndexFor(puzzleNumber: number, puzzleCount: number): number {
  if (puzzleCount <= 0) throw new Error("No puzzles");
  return (((puzzleNumber - 1) % puzzleCount) + puzzleCount) % puzzleCount;
}

/** Milliseconds until the next local midnight, when the next puzzle unlocks. */
export function msUntilNextPuzzle(now: Date): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return next.getTime() - now.getTime();
}

/** Format milliseconds as H:MM:SS for the countdown. */
export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
