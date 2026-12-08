import { copy, fill } from "../config/copy";
import { site } from "../config/site";
import { ChilliIcon, ShareIcon, StepIcons } from "./Icons";
import { Sheet } from "./Sheet";
import { PrimaryButton } from "./ui";

/** Three-step how-to-play, shown on a first visit and from the ? button. */
export function HowToSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const Card = StepIcons[0];
  const illustrations = [
    <Card key="c" className="h-6 w-6" />,
    <ChilliIcon key="g" className="h-6 w-6" />,
    site.priceRound ? (
      <span key="p" className="font-heading text-[1.35rem] leading-none">
        {site.currency}
      </span>
    ) : (
      <ShareIcon key="s" className="h-6 w-6" />
    ),
  ];
  const steps = [...copy.howTo.steps, site.priceRound ? copy.howTo.priceStep : copy.howTo.finishStep];
  return (
    <Sheet open={open} onClose={onClose} title={copy.howTo.title}>
      <ol className="mt-4 space-y-4">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-4">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-card text-ink shadow-card">
              {illustrations[i]}
              <span className="absolute -left-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[0.7rem] font-bold text-paper">
                {i + 1}
              </span>
            </div>
            <div>
              <h3 className="text-[1.05rem] font-bold">{step.title}</h3>
              <p className="mt-0.5 leading-snug text-inkMuted">{fill(step.body, { guesses: site.dishGuesses })}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 border-t border-line pt-3 text-[0.9rem] text-inkMuted">{copy.howTo.footnote}</p>
      <PrimaryButton className="mt-4 w-full" onClick={onClose} data-autofocus>
        {copy.howTo.start}
      </PrimaryButton>
    </Sheet>
  );
}
