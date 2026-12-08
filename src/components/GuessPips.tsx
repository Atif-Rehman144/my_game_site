import { ChilliIcon } from "./Icons";

/** A row of chillies: one per guess, burnt out once used. */
export function GuessPips({ total, used, small }: { total: number; used: number; small?: boolean }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <ChilliIcon
          key={i === used - 1 ? `spent-${used}` : i}
          spent={i < used}
          width={small ? 16 : 22}
          height={small ? 16 : 22}
          className={i === used - 1 && !small ? "animate-burn" : ""}
        />
      ))}
    </span>
  );
}

/** Small round markers for the price tries. */
export function TryDots({ total, used }: { total: number; used: number }) {
  return (
    <span className="flex items-center gap-1.5" aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={
            "flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 text-[0.65rem] font-bold " +
            (i < used ? "border-inkMuted/40 text-transparent" : "border-turmericInk bg-turmeric/30 text-turmericInk")
          }
        >
          ₹
        </span>
      ))}
    </span>
  );
}
