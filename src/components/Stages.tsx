import { forwardRef, useId, useState, type ReactNode } from "react";
import { copy, fill } from "../config/copy";
import { site } from "../config/site";
import { formatCountdown, msUntilNextPuzzle } from "../lib/date";
import { bestPriceBand, priceFeedback, priceMultiple, type PriceFeedback } from "../lib/price";
import { rules } from "../lib/content";
import type { Dish, Puzzle } from "../lib/types";
import { useNow } from "../hooks/useNow";
import { ClueTrail } from "./ClueTrail";
import { ArrowDownIcon, ArrowUpIcon, CheckIcon, CrossIcon, TargetIcon } from "./Icons";
import { GuessPips } from "./GuessPips";
import { PrimaryButton, TextButton } from "./ui";

export const money = (n: number) => `${site.currency}${n.toLocaleString("en-IN")}`;

/** Tag showing a dish's course, region and diet (no match/no-match: just facts). */
function DishFacts({ dish }: { dish: Dish }) {
  const facts = [dish.region, dish.course, copy.chips[dish.diet]];
  return (
    <ul className="mt-3 flex flex-wrap justify-center gap-1.5">
      {facts.map((f) => (
        <li key={f} className="rounded-full border border-line bg-card px-2.5 py-[3px] text-[0.85rem] font-bold text-inkMuted first-letter:uppercase">
          {f}
        </li>
      ))}
    </ul>
  );
}

// ------------------------------------------------------------------ dish revealed

export const DishDone = forwardRef<HTMLHeadingElement, { answer: Dish; puzzle: Puzzle; won: boolean; used: number }>(
  function DishDone({ answer, puzzle, won, used }, ref) {
    return (
      <div>
        <section className="animate-rise pt-2 text-center">
          <p className="font-bold text-inkMuted">{won ? copy.dishDone.wonTitle : copy.dishDone.lostTitle}</p>
          <h2 ref={ref} tabIndex={-1} className="mt-1 font-heading text-[2.4rem] leading-[1.1] focus:outline-none">
            {answer.name}
          </h2>
          <p className="mx-auto mt-2 max-w-[22rem] text-inkMuted">
            {won
              ? used === 1
                ? copy.dishDone.wonLineOne
                : fill(copy.dishDone.wonLine, { n: used, total: site.dishGuesses })
              : copy.dishDone.lostLine}
          </p>
          <DishFacts dish={answer} />
        </section>
        <h3 className="mb-3 mt-8 font-bold">{copy.dishDone.recipe}</h3>
        <ClueTrail puzzle={puzzle} guesses={[]} revealed={site.dishGuesses} answer={answer} showHidden={false} />
      </div>
    );
  },
);

// ------------------------------------------------------------------ price round

export function feedbackText(f: PriceFeedback): string {
  if (f.band === "spot") return copy.priceRound.spotOn;
  if (f.band === "close") return f.direction === "higher" ? copy.priceRound.closeHigher : copy.priceRound.closeLower;
  return f.direction === "higher" ? copy.priceRound.tooLow : copy.priceRound.tooHigh;
}

function FeedbackBadge({ f }: { f: PriceFeedback }) {
  const style =
    f.band === "spot"
      ? "border-curry bg-curry text-onCurry"
      : f.band === "close"
        ? "border-turmericInk bg-turmeric/25 text-ink"
        : "border-dashed border-chilli/70 text-ink";
  const Icon = f.band === "spot" ? TargetIcon : f.direction === "higher" ? ArrowUpIcon : ArrowDownIcon;
  return (
    <span className={"inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-[0.92rem] font-bold " + style}>
      <Icon className="h-4 w-4" />
      {feedbackText(f)}
    </span>
  );
}

export const PriceRound = forwardRef<HTMLHeadingElement, { answer: Dish; puzzle: Puzzle; guesses: number[] }>(
  function PriceRound({ answer, puzzle, guesses }, ref) {
    return (
      <div className="pt-1">
        <p className="font-bold text-inkMuted">{answer.name}</p>
        <h2 ref={ref} tabIndex={-1} className="mt-1 font-heading text-[1.85rem] leading-tight focus:outline-none">
          {copy.priceRound.title}
        </h2>
        <p className="mt-2 text-inkMuted">{copy.priceRound.body}</p>
        <p className="mt-4 inline-block rounded-[10px] bg-card px-3.5 py-2 font-bold shadow-card">
          {fill(copy.priceRound.serving, { serving: puzzle.serving })}
        </p>
        {guesses.length > 0 && (
          <ol className="mt-6 space-y-2.5">
            {guesses.map((g, i) => (
              <li key={i} className="animate-rise flex items-center justify-between gap-3 border-b border-dashed border-line pb-2.5">
                <span className="font-heading text-[1.5rem] tabular-nums">{money(g)}</span>
                <FeedbackBadge f={priceFeedback(g, puzzle.deliveryPrice, rules)} />
              </li>
            ))}
          </ol>
        )}
      </div>
    );
  },
);

export function PriceInput({ onGuess }: { onGuess: (n: number) => void }) {
  const [value, setValue] = useState("");
  const [invalid, setInvalid] = useState(false);
  const hintId = useId();
  const submit = () => {
    const n = Number(value);
    if (!value || !Number.isInteger(n) || n < 1 || n > 99999) {
      setInvalid(true);
      return;
    }
    onGuess(n);
    setValue("");
    setInvalid(false);
  };
  return (
    <div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <label className="flex h-12 min-w-0 flex-1 items-center rounded-full border-2 border-line bg-card pl-4 focus-within:border-ink">
          <span className="font-heading text-[1.3rem] text-inkMuted" aria-hidden>
            {site.currency}
          </span>
          <input
            id="price-input"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={5}
            autoComplete="off"
            enterKeyHint="go"
            aria-label={copy.priceRound.inputLabel}
            aria-invalid={invalid}
            aria-describedby={invalid ? hintId : undefined}
            placeholder={copy.priceRound.placeholder}
            value={value}
            onChange={(e) => {
              setValue(e.target.value.replace(/\D/g, ""));
              setInvalid(false);
            }}
            className="h-full min-w-0 flex-1 bg-transparent px-2 text-[1.15rem] font-bold tabular-nums text-ink placeholder:font-normal placeholder:text-inkMuted/80 focus:outline-none"
          />
        </label>
        <PrimaryButton type="submit" disabled={!value} className="shrink-0">
          {copy.priceRound.guess}
        </PrimaryButton>
      </form>
      {invalid && (
        <p id={hintId} className="mt-1.5 text-center text-[0.9rem] font-bold text-chilli">
          {copy.priceRound.invalid}
        </p>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ the bill

export const Bill = forwardRef<HTMLHeadingElement, { answer: Dish; puzzle: Puzzle; guesses: number[] }>(
  function Bill({ answer, puzzle, guesses }, ref) {
    const x = priceMultiple(puzzle.deliveryPrice, puzzle.homeCost);
    const xText = x.toLocaleString("en-IN", { maximumFractionDigits: 1 });
    const band = bestPriceBand(guesses, puzzle.deliveryPrice, rules);
    const closest = guesses.reduce(
      (best, g) => (Math.abs(g - puzzle.deliveryPrice) < Math.abs(best - puzzle.deliveryPrice) ? g : best),
      guesses[0] ?? 0,
    );
    const rows = [
      { label: copy.bill.home, value: puzzle.homeCost, width: (puzzle.homeCost / puzzle.deliveryPrice) * 100, bar: "bg-curry" },
      { label: copy.bill.delivery, value: puzzle.deliveryPrice, width: 100, bar: "bg-chilli" },
    ];
    return (
      <div className="pt-2">
        <div className="receipt px-5 pb-7 pt-5">
          <h2 ref={ref} tabIndex={-1} className="text-center font-heading text-[1.7rem] focus:outline-none">
            {copy.bill.title}
          </h2>
          <p className="mt-0.5 text-center text-[0.92rem] text-inkMuted">
            {answer.name}, {puzzle.serving}
          </p>
          <dl className="mt-4 space-y-4 border-y-2 border-dashed border-line py-4">
            {rows.map((r) => (
              <div key={r.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="font-bold">{r.label}</dt>
                  <dd className="font-heading text-[1.55rem] tabular-nums">
                    {money(r.value)}
                    <span className="sr-only"> {copy.bill.perServing}</span>
                  </dd>
                </div>
                <div className="mt-1.5 h-2.5 rounded-full bg-paperDeep" aria-hidden>
                  <div className={"animate-grow-x h-full rounded-full " + r.bar} style={{ width: `${r.width}%` }} />
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-col items-center gap-3">
            <span className="stamp" aria-hidden>
              <span className="text-[2.6rem] leading-none">{fill(copy.bill.multipleShort, { x: xText })}</span>
            </span>
            <p className="text-center text-[1.1rem] font-bold">{fill(copy.bill.multiple, { x: xText })}</p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-center">
          <span className="font-bold">{fill(copy.bill.yourGuess, { price: money(closest) })}</span>
          <ResultMark band={band} />
        </div>
        <p className="mt-2 text-center text-[0.85rem] text-inkMuted">{copy.bill.estimates}</p>
      </div>
    );
  },
);

function ResultMark({ band }: { band: "spot" | "close" | "far" }) {
  if (band === "spot") return <CheckIcon className="h-5 w-5 text-curry" aria-hidden />;
  if (band === "close") return <TargetIcon className="h-5 w-5 text-turmericInk" aria-hidden />;
  return <CrossIcon className="h-5 w-5 text-chilli" aria-hidden />;
}

// ------------------------------------------------------------------ results

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col-reverse rounded-[10px] bg-card px-3 py-3 text-center shadow-card">
      <dt className="mt-1 text-[0.85rem] text-inkMuted">{label}</dt>
      <dd className="text-[1.5rem] font-bold leading-none tabular-nums">{children}</dd>
    </div>
  );
}

export const Result = forwardRef<
  HTMLHeadingElement,
  {
    answer: Dish;
    puzzle: Puzzle;
    dishWon: boolean;
    dishUsed: number;
    priceGuesses: number[];
    priceWon: boolean;
    streak: number;
    bestStreak: number;
    onStats: () => void;
    shareFallback: string | null;
  }
>(function Result(p, ref) {
  const now = useNow();
  const ms = msUntilNextPuzzle(now);
  const band = bestPriceBand(p.priceGuesses, p.puzzle.deliveryPrice, rules);
  const priceText =
    band === "spot"
      ? fill(copy.result.priceSpot, { n: p.priceGuesses.length, total: site.priceTries })
      : band === "close"
        ? copy.result.priceClose
        : copy.result.priceFar;
  const ready = ms < 1000;
  // Without the price round this is the only screen after the dish, so it
  // also says whether you got it and shows the full recipe.
  const title = !site.priceRound ? (p.dishWon ? copy.dishDone.wonTitle : copy.dishDone.lostTitle) : copy.result.title;
  const dishText = p.dishWon
    ? fill(copy.result.dishSolved, { n: p.dishUsed, total: site.dishGuesses })
    : copy.result.dishNotSolved;
  const pips = <GuessPips total={site.dishGuesses} used={p.dishWon ? p.dishUsed : site.dishGuesses} small />;
  return (
    <div className="pt-2">
      <section className="animate-rise text-center">
        <p className="font-bold text-inkMuted">{title}</p>
        <h2 ref={ref} tabIndex={-1} className="mt-1 font-heading text-[2.4rem] leading-[1.1] focus:outline-none">
          {p.answer.name}
        </h2>
        {!site.priceRound && (
          <>
            {/* The score sits with the outcome; a one-row score table looked unfinished. */}
            <p className="mt-2 flex items-center justify-center gap-2 text-[0.95rem]">
              {pips}
              <span>{dishText}</span>
            </p>
            <DishFacts dish={p.answer} />
          </>
        )}
      </section>

      <article className="index-card mt-5 overflow-hidden">
        <h3 className="index-card-head px-4 pb-1.5 pt-2.5 text-[0.85rem] font-bold text-inkMuted">{copy.result.funFact}</h3>
        <p className="index-card-lines px-4 pb-3 pt-1 font-heading text-[1.08rem]">{p.puzzle.funFact}</p>
      </article>

      {site.priceRound && (
        <dl className="mt-5 divide-y divide-dashed divide-line rounded-[10px] border border-line px-4">
          <div className="flex items-center justify-between gap-3 py-3">
            <dt className="font-bold">{copy.result.dishRow}</dt>
            <dd className="flex flex-col items-end gap-0.5 text-right">
              <span className="text-[0.95rem]">{dishText}</span>
              {pips}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-3">
            <dt className="font-bold">{copy.result.priceRow}</dt>
            <dd className="flex items-center gap-2 text-[0.95rem]">
              <ResultMark band={band} />
              {priceText}
            </dd>
          </div>
        </dl>
      )}

      <dl className={(site.priceRound ? "mt-4" : "mt-5") + " grid grid-cols-2 gap-3"}>
        <Stat label={fill(copy.result.streak, { best: p.bestStreak })}>{p.streak}</Stat>
        <Stat label={ready ? copy.result.newReady : copy.result.nextIn}>
          {ready ? (
            <button type="button" className="text-[1.1rem] font-bold text-chilli underline" onClick={() => window.location.reload()}>
              {copy.result.playNew}
            </button>
          ) : (
            <span role="timer" aria-live="off">
              {formatCountdown(ms)}
            </span>
          )}
        </Stat>
      </dl>

      {p.shareFallback && (
        <label className="mt-4 block">
          <span className="text-[0.9rem] font-bold">{copy.result.shareTextLabel}</span>
          <textarea
            readOnly
            value={p.shareFallback}
            rows={4}
            className="mt-1 w-full rounded-[10px] border-2 border-line bg-card p-3 text-[0.95rem]"
            onFocus={(e) => e.currentTarget.select()}
          />
        </label>
      )}

      <div className="mt-3 flex justify-center">
        <TextButton onClick={p.onStats}>{copy.result.stats}</TextButton>
      </div>

      {!site.priceRound && (
        <>
          <h3 className="mb-3 mt-8 font-bold">{copy.dishDone.recipe}</h3>
          <ClueTrail puzzle={p.puzzle} guesses={[]} revealed={site.dishGuesses} answer={p.answer} showHidden={false} />
        </>
      )}
    </div>
  );
});

