import { useCallback, useEffect, useMemo, useState } from "react";
import { site } from "../config/site";
import { dishById, puzzles, rules } from "../lib/content";
import { puzzleIndexFor, puzzleNumberFor } from "../lib/date";
import {
  advance,
  dishStatus,
  guessDish,
  guessPrice,
  priceStatus,
  restoreGame,
  type GameState,
} from "../lib/game";
import { loadJson, saveJson } from "../lib/storage";
import { STORAGE_KEYS } from "../lib/storageKeys";
import { recordResult, sanitizeStats, type Stats } from "../lib/stats";

/**
 * Today's puzzle number. In development builds only, ?day=N in the address
 * bar previews puzzle N (see EDITING.md). Production builds ignore it.
 */
export function todayPuzzleNumber(): { number: number; preview: boolean } {
  if (import.meta.env.DEV) {
    const day = Number(new URLSearchParams(window.location.search).get("day"));
    if (Number.isInteger(day) && day > 0) return { number: day, preview: true };
  }
  return { number: puzzleNumberFor(new Date(), site.launchDate), preview: false };
}

export function useGame() {
  const { number, preview } = useMemo(todayPuzzleNumber, []);
  const puzzle = puzzles[puzzleIndexFor(number, puzzles.length)];
  const answer = dishById.get(puzzle.dish)!;

  const [state, setState] = useState<GameState>(() => {
    const s = restoreGame(loadJson(STORAGE_KEYS.game), number, rules);
    // A saved game that's already over but still marked "in progress" moves on.
    if (s.stage !== "dish" || dishStatus(s, answer.id, rules) === "playing") return s;
    return { ...s, stage: rules.priceRound ? "dishDone" : "result" };
  });
  const [stats, setStats] = useState<Stats>(() => sanitizeStats(loadJson(STORAGE_KEYS.stats), site.dishGuesses));

  useEffect(() => saveJson(STORAGE_KEYS.game, state), [state]);

  const dish = dishStatus(state, answer.id, rules);
  useEffect(() => {
    if (dish === "playing") return;
    setStats((prev) => {
      const next = recordResult(prev, number, dish === "won", state.dishGuesses.length, site.dishGuesses);
      if (next !== prev) saveJson(STORAGE_KEYS.stats, next);
      return next;
    });
  }, [dish, number, state.dishGuesses.length]);

  return {
    number,
    preview,
    puzzle,
    answer,
    state,
    stats,
    dishStatus: dish,
    priceStatus: priceStatus(state, puzzle.deliveryPrice, rules),
    guessDish: useCallback((id: string | null) => setState((s) => guessDish(s, id, answer.id, rules)), [answer.id]),
    guessPrice: useCallback(
      (value: number) => setState((s) => guessPrice(s, value, puzzle.deliveryPrice, rules)),
      [puzzle.deliveryPrice],
    ),
    advance: useCallback(() => setState((s) => advance(s, rules)), []),
  };
}
