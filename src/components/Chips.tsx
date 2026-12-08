import { copy, fill } from "../config/copy";
import type { Dish } from "../lib/types";
import { CheckIcon, CrossIcon } from "./Icons";

type Key = "course" | "region" | "diet";
const KEYS: Key[] = ["course", "region", "diet"];

function valueText(key: Key, dish: Dish): string {
  return key === "diet" ? copy.chips[dish.diet] : dish[key];
}

/** Plain-language summary of the chips, for screen readers and announcements. */
export function chipsSentence(guess: Dish, answer: Dish): string {
  return KEYS.map((k) =>
    fill(copy.announce.chip, {
      label: copy.chips[k],
      value: valueText(k, guess),
      result: guess[k] === answer[k] ? copy.chips.match : copy.chips.noMatch,
    }),
  ).join(", ");
}

/** Three chips comparing a wrong guess with the answer: course, region, veg/non-veg. */
export function Chips({ guess, answer }: { guess: Dish; answer: Dish }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={chipsSentence(guess, answer)}>
      {KEYS.map((k) => {
        const match = guess[k] === answer[k];
        return (
          <li
            key={k}
            aria-hidden
            className={
              "inline-flex items-center gap-1 rounded-full border px-2.5 py-[3px] text-[0.85rem] font-bold " +
              (match ? "border-curry bg-curry/10 text-ink" : "border-dashed border-inkMuted/50 text-inkMuted")
            }
          >
            {match ? <CheckIcon className="h-3.5 w-3.5 text-curry" /> : <CrossIcon className="h-3.5 w-3.5 text-chilli" />}
            <span className="sr-only">{copy.chips[k]}: </span>
            <span className="inline-block first-letter:uppercase">{valueText(k, guess)}</span>
          </li>
        );
      })}
    </ul>
  );
}
