import { useRef } from "react";
import { copy } from "../config/copy";
import { site } from "../config/site";
import { dishById } from "../lib/content";
import type { Dish, Puzzle } from "../lib/types";
import { ClueCard, FaceDownCard } from "./ClueCard";
import { Chips } from "./Chips";
import { SkipIcon } from "./Icons";

/**
 * The recipe so far: each revealed clue card, followed by the guess that
 * turned over the next one, then the cards still face down.
 *
 * data-scroll="guess" / "card" mark the newest guess and newest card, so
 * the page can scroll them into view after every guess.
 */
export function ClueTrail({
  puzzle,
  guesses,
  revealed,
  answer,
  showHidden = true,
}: {
  puzzle: Puzzle;
  guesses: (string | null)[];
  revealed: number;
  answer: Dish;
  showHidden?: boolean;
}) {
  // Cards that were already face up when the page loaded don't animate again.
  const shownAtLoad = useRef(revealed);
  const hidden = showHidden ? site.dishGuesses - revealed : 0;
  return (
    <ol className="space-y-3">
      {puzzle.clues.slice(0, revealed).map((clue, i) => {
        const guess = i < guesses.length ? guesses[i] : undefined;
        const guessed = guess ? dishById.get(guess) : undefined;
        const newestGuess = i === guesses.length - 1;
        return (
          <li key={i} className="space-y-2">
            <div data-scroll={i === revealed - 1 ? "card" : undefined}>
              <ClueCard n={i + 1} text={clue} turning={i >= shownAtLoad.current} tilt={i % 2 ? 0.35 : -0.35} />
            </div>
            {guess === null && (
              <p
                data-scroll={newestGuess ? "guess" : undefined}
                className="flex items-center gap-1.5 pl-3 text-[0.95rem] font-bold text-inkMuted"
              >
                <SkipIcon className="h-4 w-4" /> {copy.dishRound.skipped}
              </p>
            )}
            {guessed && guess !== answer.id && (
              <div data-scroll={newestGuess ? "guess" : undefined} className="animate-rise space-y-1.5 pl-3">
                <p className="font-bold text-ink line-through decoration-chilli decoration-2">{guessed.name}</p>
                <Chips guess={guessed} answer={answer} />
              </div>
            )}
          </li>
        );
      })}
      {Array.from({ length: hidden }, (_, i) => (
        <li key={`hidden-${revealed + i}`}>
          <FaceDownCard n={revealed + i + 1} />
        </li>
      ))}
    </ol>
  );
}
