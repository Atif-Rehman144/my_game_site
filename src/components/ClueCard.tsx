import { copy, fill } from "../config/copy";
import { site } from "../config/site";
import { LogoMark, StepIcons } from "./Icons";

/** One clue, written on an index card. `turning` plays the turn-over animation. */
export function ClueCard({ n, text, turning, tilt = 0 }: { n: number; text: string; turning?: boolean; tilt?: number }) {
  const step = copy.clues.steps[n - 1] ?? "";
  const Icon = StepIcons[n - 1] ?? StepIcons[0];
  const front = (
    <article
      className="index-card flip-face overflow-hidden"
      aria-label={fill(copy.clues.cardLabel, { n, total: site.dishGuesses, step })}
    >
      <header className="index-card-head flex items-center gap-2 px-4 pb-1.5 pt-2.5 text-[0.85rem] font-bold text-inkMuted">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[0.75rem] text-paper" aria-hidden>
          {n}
        </span>
        <Icon className="h-[18px] w-[18px]" />
        <span>{step}</span>
      </header>
      <p className="index-card-lines px-4 pb-3 pt-1 font-heading text-[1.12rem] text-ink">{text}</p>
    </article>
  );
  return (
    <div className="flip" style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined }}>
      {turning ? (
        <div className="flip-inner">
          {front}
          <CardBack n={n} className="flip-back" />
        </div>
      ) : (
        front
      )}
    </div>
  );
}

export function CardBack({ n, className = "" }: { n: number; className?: string }) {
  return (
    <div className={"card-back flex items-center justify-center gap-2 " + className} aria-hidden>
      <LogoMark className="h-6 w-6 opacity-80" />
      <span className="font-heading text-[1rem] text-ink/70">{n}</span>
    </div>
  );
}

/** A clue card still face down: a slim back showing its number and step. */
export function FaceDownCard({ n }: { n: number }) {
  const step = copy.clues.steps[n - 1] ?? "";
  return (
    <div
      className="card-back flex h-11 items-center gap-3 px-4"
      role="img"
      aria-label={fill(copy.clues.hiddenLabel, { n })}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-ink/40 text-[0.75rem] font-bold text-ink/70">
        {n}
      </span>
      <span className="text-[0.9rem] font-bold text-ink/60">{step}</span>
    </div>
  );
}
