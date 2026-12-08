import { copy } from "../config/copy";
import { site } from "../config/site";
import { visibleStreak, winRate, type Stats } from "../lib/stats";
import { Sheet } from "./Sheet";

export function StatsSheet({
  open,
  onClose,
  stats,
  todayNumber,
  todaySlot,
}: {
  open: boolean;
  onClose: () => void;
  stats: Stats;
  todayNumber: number;
  /** Which distribution bar is today's result, if today is finished. */
  todaySlot: number | null;
}) {
  const numbers = [
    { label: copy.stats.played, value: stats.played },
    { label: copy.stats.winRate, value: winRate(stats) },
    { label: copy.stats.streak, value: visibleStreak(stats, todayNumber) },
    { label: copy.stats.bestStreak, value: stats.bestStreak },
  ];
  const dist = stats.distribution.slice(0, site.dishGuesses + 1);
  const max = Math.max(1, ...dist);
  return (
    <Sheet open={open} onClose={onClose} title={copy.stats.title}>
      <dl className="mt-4 grid grid-cols-4 gap-2 text-center">
        {numbers.map((n) => (
          <div key={n.label} className="flex flex-col-reverse rounded-[10px] bg-card px-1 py-3 shadow-card">
            <dt className="mt-1 text-[0.78rem] leading-tight text-inkMuted">{n.label}</dt>
            <dd className="text-[1.6rem] font-bold leading-none tabular-nums">{n.value}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-6 font-bold">{copy.stats.distribution}</h3>
      {stats.played === 0 ? (
        <p className="mt-2 text-inkMuted">{copy.stats.empty}</p>
      ) : (
        <ul className="mt-3 space-y-1.5">
          {dist.map((count, i) => {
            const label = i < site.dishGuesses ? String(i + 1) : copy.stats.notSolved;
            const today = todaySlot === i;
            return (
              <li key={i} className="flex items-center gap-2">
                <span className="w-4 text-right font-bold tabular-nums">{label}</span>
                <span className="flex flex-1 items-center gap-2">
                  {count > 0 ? (
                    <span
                      className={
                        "flex h-6 min-w-[1.75rem] items-center justify-end rounded-[5px] px-2 text-[0.85rem] font-bold tabular-nums " +
                        (today ? "bg-chilli text-onChilli" : "bg-inkMuted/30 text-ink")
                      }
                      style={{ width: `${(count / max) * 100}%` }}
                    >
                      {count}
                    </span>
                  ) : (
                    <>
                      <span className="h-1.5 w-2 rounded-full bg-line" aria-hidden />
                      <span className="text-[0.85rem] tabular-nums text-inkMuted">0</span>
                    </>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </Sheet>
  );
}
