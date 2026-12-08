import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { copy, fill } from "./config/copy";
import { site } from "./config/site";
import { useGame } from "./hooks/useGame";
import { useTheme } from "./hooks/useTheme";
import { useVisualViewport } from "./hooks/useVisualViewport";
import { dishById, rules } from "./lib/content";
import { countFinished } from "./lib/analytics";
import { cluesRevealed } from "./lib/game";
import { bestPriceBand, priceFeedback } from "./lib/price";
import { buildShareText } from "./lib/share";
import { visibleStreak } from "./lib/stats";
import { loadText, saveText } from "./lib/storage";
import { STORAGE_KEYS } from "./lib/storageKeys";
import { chipsSentence } from "./components/Chips";
import { ClueTrail } from "./components/ClueTrail";
import { DishInput, type DishInputHandle } from "./components/DishInput";
import { GuessPips, TryDots } from "./components/GuessPips";
import { Header } from "./components/Header";
import { HowToSheet } from "./components/HowToSheet";
import { ShareIcon } from "./components/Icons";
import { RewardedClueSlot } from "./components/RewardedClueSlot";
import { Bill, DishDone, PriceInput, PriceRound, Result, feedbackText } from "./components/Stages";
import { StatsSheet } from "./components/StatsSheet";
import { PrimaryButton, TextButton } from "./components/ui";

type ShareOutcome = "shared" | "copied" | "failed" | "cancelled";

async function shareResult(text: string): Promise<ShareOutcome> {
  // Phones get the native share sheet; computers copy to the clipboard.
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch && typeof navigator.share === "function") {
    try {
      await navigator.share({ text });
      return "shared";
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return "cancelled";
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    return "copied";
  } catch {
    /* fall through to the old way */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok ? "copied" : "failed";
  } catch {
    return "failed";
  }
}

export default function App() {
  const game = useGame();
  const { number, puzzle, answer, state, stats } = game;
  const { theme, toggle } = useTheme();

  const [helpOpen, setHelpOpen] = useState(() => !loadText(STORAGE_KEYS.seenHelp));
  const [statsOpen, setStatsOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [shareFallback, setShareFallback] = useState<string | null>(null);

  const scrollRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const dockActionRef = useRef<HTMLButtonElement>(null);
  const dishInputRef = useRef<DishInputHandle>(null);

  const revealed = cluesRevealed(state, answer.id, rules);
  const dishUsed = state.dishGuesses.length;
  const excluded = useMemo(() => new Set(state.dishGuesses.filter((g): g is string => !!g)), [state.dishGuesses]);

  // Keep the newest guess's feedback and the newest clue in view, also when
  // the phone keyboard opens and the visible area shrinks.
  const scrollToLatest = useCallback((smooth = true) => {
    const box = scrollRef.current;
    if (!box || state.stage !== "dish") return;
    const card = box.querySelector<HTMLElement>('[data-scroll="card"]');
    if (!card) return;
    const guess = box.querySelector<HTMLElement>('[data-scroll="guess"]');
    const boxTop = box.getBoundingClientRect().top;
    const top = (el: HTMLElement) => el.getBoundingClientRect().top - boxTop + box.scrollTop;
    const cardBottom = top(card) + card.offsetHeight;
    // Start at the last guess if the new card still fits below it; otherwise at the card itself.
    const target = guess && cardBottom - top(guess) + 16 <= box.clientHeight ? top(guess) - 12 : top(card) - 12;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (Math.abs(box.scrollTop - target) > 2) {
      box.scrollTo({ top: Math.max(0, target), behavior: smooth && !reduce ? "smooth" : "auto" });
    }
  }, [state.stage]);
  useVisualViewport(useCallback(() => scrollToLatest(false), [scrollToLatest]));
  useLayoutEffect(() => {
    if (revealed > 1) scrollToLatest();
  }, [revealed, scrollToLatest]);

  // On each new stage: start at the top and move focus to its main action.
  const firstStage = useRef(true);
  useEffect(() => {
    if (state.stage !== "dish") scrollRef.current?.scrollTo({ top: 0 });
    if (firstStage.current) {
      firstStage.current = false;
      return;
    }
    if (state.stage === "price") document.getElementById("price-input")?.focus();
    else if (state.stage !== "dish") (dockActionRef.current ?? headingRef.current)?.focus();
  }, [state.stage]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  const closeHelp = () => {
    setHelpOpen(false);
    saveText(STORAGE_KEYS.seenHelp, "1");
  };

  const onGuessDish = (id: string | null) => {
    const used = dishUsed + 1;
    if (id === answer.id) {
      setAnnouncement(fill(copy.announce.won, { dish: answer.name }));
      countFinished(true);
    } else if (used >= site.dishGuesses) {
      setAnnouncement(fill(copy.announce.lost, { dish: answer.name }));
      countFinished(false);
    } else if (id === null) setAnnouncement(fill(copy.announce.skipped, { n: used + 1 }));
    else {
      const guess = dishById.get(id)!;
      setAnnouncement(fill(copy.announce.wrong, { dish: guess.name, chips: chipsSentence(guess, answer), n: used + 1 }));
    }
    game.guessDish(id);
  };

  const onGuessPrice = (value: number) => {
    const f = priceFeedback(value, puzzle.deliveryPrice, rules);
    setAnnouncement(`${site.currency}${value}: ${feedbackText(f)}`);
    game.guessPrice(value);
  };

  const onShare = async () => {
    const text = buildShareText(
      {
        puzzleNumber: number,
        dishWon: game.dishStatus === "won",
        dishGuessesUsed: dishUsed,
        price: site.priceRound
          ? {
              band: bestPriceBand(state.priceGuesses, puzzle.deliveryPrice, rules),
              triesUsed: state.priceGuesses.length,
              won: game.priceStatus === "won",
            }
          : undefined,
      },
      site,
    );
    const outcome = await shareResult(text);
    if (outcome === "copied") {
      setToast(copy.result.copied);
      setShareFallback(null);
    } else if (outcome === "failed") {
      setShareFallback(text);
      setToast(copy.result.copyFailed);
    }
  };

  const todaySlot =
    game.dishStatus === "won" ? dishUsed - 1 : game.dishStatus === "lost" ? site.dishGuesses : null;

  // ---------------------------------------------------------------- screens
  let body: React.ReactNode;
  let dock: React.ReactNode;
  switch (state.stage) {
    case "dish": {
      const left = site.dishGuesses - dishUsed;
      body = (
        <>
          <p className="mb-3 font-bold text-inkMuted">{copy.dishRound.intro}</p>
          <ClueTrail puzzle={puzzle} guesses={state.dishGuesses} revealed={revealed} answer={answer} />
        </>
      );
      dock = (
        <>
          <RewardedClueSlot cluesLeft={site.dishGuesses - revealed} />
          <div className="mb-2 flex items-center justify-between gap-3">
            <GuessPips total={site.dishGuesses} used={dishUsed} />
            <span className="text-[0.95rem] font-bold" aria-live="polite">
              {left === 1 ? copy.dishRound.guessesLeftOne : fill(copy.dishRound.guessesLeft, { n: left })}
            </span>
          </div>
          <DishInput ref={dishInputRef} excluded={excluded} onGuess={onGuessDish} />
          <div className="hide-when-typing mt-1 flex justify-center">
            <TextButton onClick={() => onGuessDish(null)}>
              {left === 1 ? copy.dishRound.skipLast : copy.dishRound.skip}
            </TextButton>
          </div>
        </>
      );
      break;
    }
    case "dishDone":
      body = <DishDone ref={headingRef} answer={answer} puzzle={puzzle} won={game.dishStatus === "won"} used={dishUsed} />;
      dock = (
        <PrimaryButton ref={dockActionRef} className="w-full" onClick={game.advance}>
          {copy.dishDone.next}
        </PrimaryButton>
      );
      break;
    case "price": {
      const left = site.priceTries - state.priceGuesses.length;
      body = <PriceRound ref={headingRef} answer={answer} puzzle={puzzle} guesses={state.priceGuesses} />;
      dock = (
        <>
          <div className="mb-2 flex items-center justify-between gap-3">
            <TryDots total={site.priceTries} used={state.priceGuesses.length} />
            <span className="text-[0.95rem] font-bold" aria-live="polite">
              {left === 1 ? copy.priceRound.triesLeftOne : fill(copy.priceRound.triesLeft, { n: left })}
            </span>
          </div>
          <PriceInput onGuess={onGuessPrice} />
        </>
      );
      break;
    }
    case "priceDone":
      body = <Bill ref={headingRef} answer={answer} puzzle={puzzle} guesses={state.priceGuesses} />;
      dock = (
        <PrimaryButton ref={dockActionRef} className="w-full" onClick={game.advance}>
          {copy.bill.next}
        </PrimaryButton>
      );
      break;
    case "result":
      body = (
        <Result
          ref={headingRef}
          answer={answer}
          puzzle={puzzle}
          dishWon={game.dishStatus === "won"}
          dishUsed={dishUsed}
          priceGuesses={state.priceGuesses}
          priceWon={game.priceStatus === "won"}
          streak={visibleStreak(stats, number)}
          bestStreak={stats.bestStreak}
          onStats={() => setStatsOpen(true)}
          shareFallback={shareFallback}
        />
      );
      dock = (
        <PrimaryButton ref={dockActionRef} className="w-full" onClick={onShare}>
          <ShareIcon className="h-5 w-5" />
          {copy.result.share}
        </PrimaryButton>
      );
      break;
  }

  return (
    <div className="app-frame flex justify-center">
      <div className="flex h-full w-full max-w-[30rem] flex-col sm:border-x sm:border-line/80">
        <Header
          number={number}
          theme={theme}
          onToggleTheme={toggle}
          onHelp={() => setHelpOpen(true)}
          onStats={() => setStatsOpen(true)}
        />
        {game.preview && (
          <p className="bg-turmeric/30 px-4 py-1 text-center text-[0.8rem] font-bold">{fill(copy.devPreview, { n: number })}</p>
        )}
        <main ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain px-4 pb-6 pt-4">
          {body}
        </main>
        <div className="dock relative shrink-0 border-t border-line/80 bg-paperDeep px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
          {toast && (
            <div
              role="status"
              className="animate-rise absolute inset-x-4 bottom-full mb-3 rounded-[12px] bg-ink px-4 py-3 text-center font-bold text-paper shadow-lift"
            >
              {toast}
            </div>
          )}
          {dock}
        </div>
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <HowToSheet open={helpOpen} onClose={closeHelp} />
      <StatsSheet
        open={statsOpen}
        onClose={() => setStatsOpen(false)}
        stats={stats}
        todayNumber={number}
        todaySlot={todaySlot}
      />
    </div>
  );
}
