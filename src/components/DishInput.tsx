import { forwardRef, useId, useImperativeHandle, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { copy, fill } from "../config/copy";
import { searchIndex } from "../lib/content";
import { searchDishes } from "../lib/search";
import type { Dish } from "../lib/types";
import { PrimaryButton } from "./ui";

export interface DishInputHandle {
  focus: () => void;
}

/**
 * Type-ahead dish picker (an ARIA combobox). Only dishes from the list can
 * be guessed: the Guess button stays off until one is picked.
 */
export const DishInput = forwardRef<DishInputHandle, { excluded: ReadonlySet<string>; onGuess: (id: string) => void }>(
  function DishInput({ excluded, onGuess }, ref) {
    const inputRef = useRef<HTMLInputElement>(null);
    const listId = useId();
    const hintId = useId();
    const [query, setQuery] = useState("");
    const [picked, setPicked] = useState<Dish | null>(null);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const [hint, setHint] = useState(false);
    const [shakeKey, setShakeKey] = useState(0);

    useImperativeHandle(ref, () => ({ focus: () => inputRef.current?.focus() }), []);

    const results = useMemo(
      () => (picked ? [] : searchDishes(searchIndex, query, excluded)),
      [query, picked, excluded],
    );
    const listOpen = open && !picked && query.trim().length > 0;

    const pick = (d: Dish) => {
      setPicked(d);
      setQuery(d.name);
      setOpen(false);
      setHint(false);
    };

    const submit = () => {
      if (!picked) {
        setHint(true);
        setShakeKey((k) => k + 1);
        return;
      }
      onGuess(picked.id);
      setPicked(null);
      setQuery("");
      setActive(0);
      inputRef.current?.focus();
    };

    const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (!results.length) return;
        e.preventDefault();
        setOpen(true);
        setActive((a) => (e.key === "ArrowDown" ? (a + 1) % results.length : (a - 1 + results.length) % results.length));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (listOpen && results[active]) pick(results[active].dish);
        else submit();
      } else if (e.key === "Escape" && listOpen) {
        e.preventDefault();
        setOpen(false);
      }
    };

    const activeId = listOpen && results[active] ? `${listId}-${active}` : undefined;

    return (
      <div className="relative">
        {listOpen && (
          <div className="absolute inset-x-0 bottom-full z-20 mb-2 overflow-hidden rounded-[14px] border border-line bg-card shadow-lift">
            {results.length ? (
              <ul
                id={listId}
                role="listbox"
                aria-label={copy.dishRound.inputLabel}
                className="max-h-[min(19rem,calc(var(--vvh,100dvh)*0.3))] overflow-y-auto py-1"
              >
                {results.map((r, i) => (
                  <li
                    key={r.dish.id}
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={i === active}
                    className={
                      "flex min-h-11 cursor-pointer flex-col justify-center border-l-4 px-4 py-1.5 " +
                      (i === active ? "border-turmeric bg-turmeric/15" : "border-transparent")
                    }
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => pick(r.dish)}
                  >
                    <span className="font-bold">{r.dish.name}</span>
                    {r.matchedAlias && (
                      <span className="text-[0.85rem] text-inkMuted">{fill(copy.dishRound.alsoCalled, { alias: r.matchedAlias })}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-3 text-inkMuted" role="status">
                {fill(copy.dishRound.noMatches, { query: query.trim() })}
              </p>
            )}
          </div>
        )}
        <div key={shakeKey} className={"flex gap-2 " + (shakeKey ? "animate-shake" : "")}>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label={copy.dishRound.inputLabel}
            aria-expanded={listOpen}
            aria-controls={listOpen && results.length ? listId : undefined}
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            aria-describedby={hint ? hintId : undefined}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
            placeholder={copy.dishRound.placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPicked(null);
              setOpen(true);
              setActive(0);
              setHint(false);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            onKeyDown={onKeyDown}
            className="h-12 min-w-0 flex-1 rounded-full border-2 border-line bg-card px-4 text-[1.05rem] text-ink placeholder:text-inkMuted/80 focus:border-ink focus:outline-none"
          />
          <PrimaryButton onClick={submit} disabled={!picked} className="shrink-0">
            {copy.dishRound.guess}
          </PrimaryButton>
        </div>
        {hint && (
          <p id={hintId} className="mt-1.5 text-center text-[0.9rem] font-bold text-chilli">
            {copy.dishRound.pickFromList}
          </p>
        )}
      </div>
    );
  },
);
